"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { SkillCategory, ParaphrasePair } from "@/data/ielts-content";
import { audioEngine } from "./sound";
import {
  buildEffectiveDailyLogs,
  createEmptyDailyLog,
  getSpeakingTakes,
  mergeDailyLogs,
  mergeSpeakingItems,
  upsertById,
  type DailyListeningItem,
  type DailySpeakingItem,
  type DailyStudyLog,
  type DailyVocabItem,
  type DailyWritingItem,
  type SpeakingRecordingTake,
  type StudyResumeState,
} from "./daily-log";
import {
  addDaysToDateKey,
  buildEffectiveEbbinghausMap,
  computeNextRecordAfterReview,
  mergeEbbinghausMaps,
  type EbbinghausRecord,
} from "./ebbinghaus";

export interface FlowWin {
  id: string;
  title: string;
  category: SkillCategory;
  createdAt: string; // ISO string
  dateKey: string; // YYYY-MM-DD local
  note?: string;
}

export interface SavedWritingEntry {
  id: string;
  essayId: string;
  essayTitle: string;
  taskType: "Task 1" | "Task 2";
  text: string;
  wordCount: number;
  updatedAt: string; // ISO string
}

export interface ListeningMemory {
  masteredIds: string[];
  missedIds: string[];
}

export interface SpeakingTopicMemory {
  note: string;
  practiceCount: number;
  lastPracticedAt?: string;
}

export interface WeaponMemoryRecord {
  completedShellIds: string[];
  customSentence?: string;
  reviewCount: number;
  lastMasteredAt?: string;
}

export type EnergyMode = "normal" | "tired";
export type CloudSyncStatus =
  | "loading"
  | "synced"
  | "saving"
  | "needs-passphrase"
  | "local-only";

export interface SyncCapabilitiesState {
  authMode: "cursor" | "passphrase";
  cloudConfigured: boolean;
  passphraseLocked: boolean;
  minPassphraseLength: number;
}

const STORAGE_KEY_SYNC_PASSPHRASE = "ielts-flow-sync-passphrase-v1";

const STORAGE_KEY_WINS = "ielts-flow-wins-v1";
const STORAGE_KEY_MODE = "ielts-flow-energy-mode-v1";
const STORAGE_KEY_CUSTOM_PAIRS = "ielts-flow-custom-pairs-v1";
const STORAGE_KEY_MASTERED_PAIRS = "ielts-flow-mastered-pairs-v1";
const STORAGE_KEY_REVIEW_PAIRS = "ielts-flow-review-pairs-v1";
const STORAGE_KEY_SEEN_PAIRS = "ielts-flow-seen-pairs-v1";
const STORAGE_KEY_WRITING_DRAFTS = "ielts-flow-writing-drafts-v1";
const STORAGE_KEY_WRITING_HISTORY = "ielts-flow-writing-history-v1";
const STORAGE_KEY_LISTENING_MEM = "ielts-flow-listening-mem-v1";
const STORAGE_KEY_SPEAKING_MEM = "ielts-flow-speaking-mem-v1";
const STORAGE_KEY_FLOW_RUNS = "ielts-flow-run-count-v1";
const STORAGE_KEY_MASTERED_WEAPONS = "ielts-flow-mastered-weapons-v1";
const STORAGE_KEY_WEAPON_MEM = "ielts-flow-weapon-mem-v1";
const STORAGE_KEY_SPELLING_777 = "ielts-flow-spelling-777-v1";
const STORAGE_KEY_DAILY_LOGS = "ielts-flow-daily-logs-v1";
const STORAGE_KEY_RESUME = "ielts-flow-resume-v1";
const STORAGE_KEY_EBBINGHAUS = "ielts-flow-ebbinghaus-v1";
const STORE_EVENT = "ielts-flow-store-updated";

const EMPTY_WINS: FlowWin[] = [];
const EMPTY_PAIRS: ParaphrasePair[] = [];
const EMPTY_IDS: string[] = [];
const EMPTY_DRAFTS: Record<string, string> = {};
const EMPTY_WRITING_HISTORY: SavedWritingEntry[] = [];
const EMPTY_LISTENING_MEM: ListeningMemory = { masteredIds: [], missedIds: [] };
const EMPTY_SPELLING_777_MEM: ListeningMemory = { masteredIds: [], missedIds: [] };
const EMPTY_SPEAKING_MEM: Record<string, SpeakingTopicMemory> = {};
const EMPTY_WEAPON_MEM: Record<string, WeaponMemoryRecord> = {};
const EMPTY_DAILY_LOGS: Record<string, DailyStudyLog> = {};
const EMPTY_RESUME: StudyResumeState = {};
const EMPTY_EBBINGHAUS: Record<string, EbbinghausRecord> = {};

export function formatLocalDateKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function subscribeStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

let cloudSyncInitialized = false;
let cloudSyncEnabled = false;
let saveDebounceTimer: ReturnType<typeof setTimeout> | null = null;
const syncStatusListeners = new Set<(s: CloudSyncStatus) => void>();
let currentSyncStatus: CloudSyncStatus = "loading";

const DEFAULT_SYNC_CAPABILITIES: SyncCapabilitiesState = {
  authMode: "passphrase",
  cloudConfigured: false,
  passphraseLocked: false,
  minPassphraseLength: 8,
};
let currentSyncCapabilities: SyncCapabilitiesState = DEFAULT_SYNC_CAPABILITIES;
const syncCapabilitiesListeners = new Set<
  (caps: SyncCapabilitiesState) => void
>();

function setGlobalSyncStatus(next: CloudSyncStatus) {
  currentSyncStatus = next;
  syncStatusListeners.forEach((fn) => fn(next));
}

function setGlobalSyncCapabilities(next: SyncCapabilitiesState) {
  currentSyncCapabilities = next;
  syncCapabilitiesListeners.forEach((fn) => fn(next));
}

function readStoredPassphrase(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(STORAGE_KEY_SYNC_PASSPHRASE)?.trim() ?? "";
  } catch {
    return "";
  }
}

function writeStoredPassphrase(passphrase: string) {
  if (typeof window === "undefined") return;
  try {
    if (passphrase.trim()) {
      window.localStorage.setItem(STORAGE_KEY_SYNC_PASSPHRASE, passphrase.trim());
    } else {
      window.localStorage.removeItem(STORAGE_KEY_SYNC_PASSPHRASE);
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // ignore storage errors
  }
}

function buildSyncHeaders(passphraseOverride?: string): Record<string, string> {
  const headers: Record<string, string> = {};
  const activePass =
    passphraseOverride !== undefined
      ? passphraseOverride.trim()
      : readStoredPassphrase();
  if (currentSyncCapabilities.authMode === "passphrase" && activePass) {
    headers["x-sync-passphrase"] = activePass;
  }
  return headers;
}

function createCachedJsonReader<T>(key: string, fallback: T) {
  let cachedRaw: string | null = null;
  let cachedValue: T = fallback;

  return {
    read(): T {
      if (typeof window === "undefined") return fallback;
      try {
        const raw = window.localStorage.getItem(key);
        if (raw === cachedRaw) return cachedValue;
        cachedRaw = raw;
        if (!raw) {
          cachedValue = fallback;
        } else {
          cachedValue = JSON.parse(raw) as T;
        }
        return cachedValue;
      } catch {
        return fallback;
      }
    },
    write(value: T, skipCloudSchedule = false) {
      try {
        const serialized = JSON.stringify(value);
        window.localStorage.setItem(key, serialized);
        cachedRaw = serialized;
        cachedValue = value;
        window.dispatchEvent(new Event(STORE_EVENT));
        if (!skipCloudSchedule) {
          scheduleCloudPush();
        }
      } catch {
        // ignore storage quota errors
      }
    },
  };
}

const winsStore = createCachedJsonReader<FlowWin[]>(STORAGE_KEY_WINS, EMPTY_WINS);
const customPairsStore = createCachedJsonReader<ParaphrasePair[]>(
  STORAGE_KEY_CUSTOM_PAIRS,
  EMPTY_PAIRS
);
const masteredPairsStore = createCachedJsonReader<string[]>(
  STORAGE_KEY_MASTERED_PAIRS,
  EMPTY_IDS
);
const reviewPairsStore = createCachedJsonReader<string[]>(
  STORAGE_KEY_REVIEW_PAIRS,
  EMPTY_IDS
);
const seenPairsStore = createCachedJsonReader<string[]>(
  STORAGE_KEY_SEEN_PAIRS,
  EMPTY_IDS
);
const writingDraftsStore = createCachedJsonReader<Record<string, string>>(
  STORAGE_KEY_WRITING_DRAFTS,
  EMPTY_DRAFTS
);
const writingHistoryStore = createCachedJsonReader<SavedWritingEntry[]>(
  STORAGE_KEY_WRITING_HISTORY,
  EMPTY_WRITING_HISTORY
);
const listeningMemStore = createCachedJsonReader<ListeningMemory>(
  STORAGE_KEY_LISTENING_MEM,
  EMPTY_LISTENING_MEM
);
const speakingMemStore = createCachedJsonReader<Record<string, SpeakingTopicMemory>>(
  STORAGE_KEY_SPEAKING_MEM,
  EMPTY_SPEAKING_MEM
);
const masteredWeaponsStore = createCachedJsonReader<string[]>(
  STORAGE_KEY_MASTERED_WEAPONS,
  EMPTY_IDS
);
const weaponMemStore = createCachedJsonReader<Record<string, WeaponMemoryRecord>>(
  STORAGE_KEY_WEAPON_MEM,
  EMPTY_WEAPON_MEM
);
const spelling777Store = createCachedJsonReader<ListeningMemory>(
  STORAGE_KEY_SPELLING_777,
  EMPTY_SPELLING_777_MEM
);
const dailyLogsStore = createCachedJsonReader<Record<string, DailyStudyLog>>(
  STORAGE_KEY_DAILY_LOGS,
  EMPTY_DAILY_LOGS
);
const resumeStore = createCachedJsonReader<StudyResumeState>(
  STORAGE_KEY_RESUME,
  EMPTY_RESUME
);
const ebbinghausStore = createCachedJsonReader<Record<string, EbbinghausRecord>>(
  STORAGE_KEY_EBBINGHAUS,
  EMPTY_EBBINGHAUS
);

interface CloudStateSnapshot {
  wins?: FlowWin[];
  customPairs?: ParaphrasePair[];
  masteredPairIds?: string[];
  reviewPairIds?: string[];
  seenPairIds?: string[];
  writingDrafts?: Record<string, string>;
  writingHistory?: SavedWritingEntry[];
  listeningMemory?: ListeningMemory;
  speakingMemory?: Record<string, SpeakingTopicMemory>;
  masteredWeaponIds?: string[];
  weaponMemory?: Record<string, WeaponMemoryRecord>;
  spelling777Memory?: ListeningMemory;
  dailyLogs?: Record<string, DailyStudyLog>;
  resumeState?: StudyResumeState;
  ebbinghausMap?: Record<string, EbbinghausRecord>;
  updatedAt?: string;
}

function buildLocalSnapshot(): CloudStateSnapshot {
  return {
    wins: winsStore.read(),
    customPairs: customPairsStore.read(),
    masteredPairIds: masteredPairsStore.read(),
    reviewPairIds: reviewPairsStore.read(),
    seenPairIds: seenPairsStore.read(),
    writingDrafts: writingDraftsStore.read(),
    writingHistory: writingHistoryStore.read(),
    listeningMemory: listeningMemStore.read(),
    speakingMemory: speakingMemStore.read(),
    masteredWeaponIds: masteredWeaponsStore.read(),
    weaponMemory: weaponMemStore.read(),
    spelling777Memory: spelling777Store.read(),
    dailyLogs: dailyLogsStore.read(),
    resumeState: resumeStore.read(),
    ebbinghausMap: ebbinghausStore.read(),
    updatedAt: new Date().toISOString(),
  };
}

function mergeUniqueStrings(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b]));
}

function mergeMemoryPairs(local: ListeningMemory, remote?: ListeningMemory): ListeningMemory {
  if (!remote) return local;
  const masteredIds = mergeUniqueStrings(local.masteredIds, remote.masteredIds);
  const masteredSet = new Set(masteredIds);
  const missedIds = mergeUniqueStrings(local.missedIds, remote.missedIds).filter(
    (id) => !masteredSet.has(id)
  );
  return { masteredIds, missedIds };
}

function applyMergedCloudSnapshot(remote: CloudStateSnapshot) {
  const local = buildLocalSnapshot();

  // Union wins by id
  const winMap = new Map<string, FlowWin>();
  for (const w of [...(remote.wins ?? []), ...(local.wins ?? [])]) {
    if (!winMap.has(w.id)) winMap.set(w.id, w);
  }
  const mergedWins = Array.from(winMap.values())
    .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1))
    .slice(0, 180);
  winsStore.write(mergedWins, true);

  // Union custom pairs
  const pairMap = new Map<string, ParaphrasePair>();
  for (const p of [...(remote.customPairs ?? []), ...(local.customPairs ?? [])]) {
    if (!pairMap.has(p.id)) pairMap.set(p.id, p);
  }
  customPairsStore.write(Array.from(pairMap.values()).slice(0, 120), true);

  const mergedMasteredPairs = mergeUniqueStrings(local.masteredPairIds, remote.masteredPairIds);
  const masteredPairSet = new Set(mergedMasteredPairs);
  masteredPairsStore.write(mergedMasteredPairs, true);
  reviewPairsStore.write(
    mergeUniqueStrings(local.reviewPairIds, remote.reviewPairIds).filter(
      (id) => !masteredPairSet.has(id)
    ),
    true
  );
  seenPairsStore.write(mergeUniqueStrings(local.seenPairIds, remote.seenPairIds), true);

  writingDraftsStore.write(
    { ...(remote.writingDrafts ?? {}), ...(local.writingDrafts ?? {}) },
    true
  );

  // Union writing history by essayId keeping newest
  const histMap = new Map<string, SavedWritingEntry>();
  for (const item of [...(remote.writingHistory ?? []), ...(local.writingHistory ?? [])]) {
    const prev = histMap.get(item.essayId);
    if (!prev || item.updatedAt > prev.updatedAt) histMap.set(item.essayId, item);
  }
  writingHistoryStore.write(
    Array.from(histMap.values())
      .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1))
      .slice(0, 80),
    true
  );

  listeningMemStore.write(
    mergeMemoryPairs(local.listeningMemory ?? EMPTY_LISTENING_MEM, remote.listeningMemory),
    true
  );
  spelling777Store.write(
    mergeMemoryPairs(
      local.spelling777Memory ?? EMPTY_SPELLING_777_MEM,
      remote.spelling777Memory
    ),
    true
  );

  // Merge speaking memory keeping higher practiceCount & non-empty note
  const spKeys = new Set([
    ...Object.keys(remote.speakingMemory ?? {}),
    ...Object.keys(local.speakingMemory ?? {}),
  ]);
  const mergedSpeaking: Record<string, SpeakingTopicMemory> = {};
  for (const k of spKeys) {
    const l = local.speakingMemory?.[k];
    const r = remote.speakingMemory?.[k];
    mergedSpeaking[k] = {
      note: l?.note || r?.note || "",
      practiceCount: Math.max(l?.practiceCount ?? 0, r?.practiceCount ?? 0),
      lastPracticedAt:
        (l?.lastPracticedAt ?? "") >= (r?.lastPracticedAt ?? "")
          ? l?.lastPracticedAt
          : r?.lastPracticedAt,
    };
  }
  speakingMemStore.write(mergedSpeaking, true);

  // Merge mastered weapons & weapon memory
  masteredWeaponsStore.write(
    mergeUniqueStrings(local.masteredWeaponIds, remote.masteredWeaponIds),
    true
  );

  const wKeys = new Set([
    ...Object.keys(remote.weaponMemory ?? {}),
    ...Object.keys(local.weaponMemory ?? {}),
  ]);
  const mergedWeaponMem: Record<string, WeaponMemoryRecord> = {};
  for (const k of wKeys) {
    const l = local.weaponMemory?.[k];
    const r = remote.weaponMemory?.[k];
    mergedWeaponMem[k] = {
      completedShellIds: mergeUniqueStrings(l?.completedShellIds, r?.completedShellIds),
      customSentence: l?.customSentence || r?.customSentence,
      reviewCount: Math.max(l?.reviewCount ?? 0, r?.reviewCount ?? 0),
      lastMasteredAt:
        (l?.lastMasteredAt ?? "") >= (r?.lastMasteredAt ?? "")
          ? l?.lastMasteredAt
          : r?.lastMasteredAt,
    };
  }
  weaponMemStore.write(mergedWeaponMem, true);

  // Merge daily check-in logs
  dailyLogsStore.write(mergeDailyLogs(local.dailyLogs, remote.dailyLogs), true);

  // Merge Ebbinghaus spaced-repetition schedule
  ebbinghausStore.write(
    mergeEbbinghausMaps(local.ebbinghausMap, remote.ebbinghausMap),
    true
  );

  // Merge resume state (prefer remote if local unset)
  resumeStore.write(
    {
      ...(remote.resumeState ?? {}),
      ...(local.resumeState ?? {}),
    },
    true
  );
}

async function pushCloudSnapshotNow(passphraseOverride?: string) {
  if (!cloudSyncEnabled || typeof window === "undefined") return false;
  setGlobalSyncStatus("saving");
  try {
    const res = await fetch("/api/study-state", {
      method: "PUT",
      headers: {
        "content-type": "application/json",
        ...buildSyncHeaders(passphraseOverride),
      },
      body: JSON.stringify({ state: buildLocalSnapshot() }),
    });
    if (res.ok) {
      setGlobalSyncStatus("synced");
      return true;
    }
    if (res.status === 401 && currentSyncCapabilities.authMode === "passphrase") {
      cloudSyncEnabled = false;
      setGlobalSyncStatus("needs-passphrase");
      return false;
    }
    setGlobalSyncStatus("local-only");
    return false;
  } catch {
    setGlobalSyncStatus("local-only");
    return false;
  }
}

function scheduleCloudPush() {
  if (!cloudSyncEnabled || typeof window === "undefined") return;
  if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
  saveDebounceTimer = setTimeout(() => {
    void pushCloudSnapshotNow();
  }, 850);
}

async function pullMergeAndPush(
  passphraseOverride?: string
): Promise<{ ok: boolean; error?: string; mergedFromCloud?: boolean }> {
  try {
    const res = await fetch("/api/study-state", {
      cache: "no-store",
      headers: buildSyncHeaders(passphraseOverride),
    });
    if (!res.ok) {
      let errMsg = "无法连接云端同步服务";
      try {
        const body = (await res.json()) as { error?: string };
        if (body?.error) errMsg = body.error;
      } catch {
        // ignore JSON parse failure
      }
      cloudSyncEnabled = false;
      if (
        (res.status === 401 || res.status === 400) &&
        currentSyncCapabilities.authMode === "passphrase"
      ) {
        setGlobalSyncStatus("needs-passphrase");
      } else {
        setGlobalSyncStatus("local-only");
      }
      return { ok: false, error: errMsg };
    }

    const data = (await res.json()) as { state: CloudStateSnapshot | null };
    cloudSyncEnabled = true;
    const localBefore = JSON.stringify(buildLocalSnapshot());
    if (data.state) {
      applyMergedCloudSnapshot(data.state);
    }
    const localAfter = JSON.stringify(buildLocalSnapshot());
    if (!data.state || localBefore !== localAfter) {
      await pushCloudSnapshotNow(passphraseOverride);
    } else {
      setGlobalSyncStatus("synced");
    }
    return { ok: true, mergedFromCloud: Boolean(data.state) };
  } catch {
    cloudSyncEnabled = false;
    setGlobalSyncStatus("local-only");
    return { ok: false, error: "网络异常，暂时以本地存储运行" };
  }
}

async function initCloudSyncOnce() {
  if (cloudSyncInitialized || typeof window === "undefined") return;
  cloudSyncInitialized = true;
  setGlobalSyncStatus("loading");

  try {
    const cfgRes = await fetch("/api/sync-config", { cache: "no-store" });
    if (cfgRes.ok) {
      const caps = (await cfgRes.json()) as SyncCapabilitiesState;
      setGlobalSyncCapabilities(caps);
      if (!caps.cloudConfigured) {
        cloudSyncEnabled = false;
        setGlobalSyncStatus("local-only");
        return;
      }
      if (caps.authMode === "passphrase" && !readStoredPassphrase()) {
        cloudSyncEnabled = false;
        setGlobalSyncStatus("needs-passphrase");
        return;
      }
    }
  } catch {
    // Fallback to direct /api/study-state check below
  }

  await pullMergeAndPush();
}

export async function connectSyncPassphrase(
  passphrase: string
): Promise<{ ok: boolean; error?: string; mergedFromCloud?: boolean }> {
  const cleaned = passphrase.trim();
  if (!cleaned) {
    return { ok: false, error: "请输入专属同步口令" };
  }
  setGlobalSyncStatus("loading");
  const result = await pullMergeAndPush(cleaned);
  if (result.ok) {
    writeStoredPassphrase(cleaned);
  }
  return result;
}

export function disconnectSyncPassphrase() {
  writeStoredPassphrase("");
  cloudSyncEnabled = false;
  if (currentSyncCapabilities.cloudConfigured) {
    setGlobalSyncStatus("needs-passphrase");
  } else {
    setGlobalSyncStatus("local-only");
  }
}

export async function syncCloudNow(): Promise<{
  ok: boolean;
  error?: string;
  mergedFromCloud?: boolean;
}> {
  if (!currentSyncCapabilities.cloudConfigured) {
    return { ok: false, error: "未配置云端数据库，当前为纯本地浏览器模式" };
  }
  if (
    currentSyncCapabilities.authMode === "passphrase" &&
    !readStoredPassphrase()
  ) {
    return { ok: false, error: "请先输入专属同步口令" };
  }
  setGlobalSyncStatus("saving");
  return await pullMergeAndPush();
}

export function exportStudyBackupJson(): string {
  return JSON.stringify(
    {
      format: "ielts-flow-backup-v1",
      exportedAt: new Date().toISOString(),
      state: buildLocalSnapshot(),
    },
    null,
    2
  );
}

export async function importStudyBackupJson(rawText: string): Promise<{
  ok: boolean;
  error?: string;
  stats?: {
    weapons: number;
    words777: number;
    reviewItems: number;
    days: number;
  };
}> {
  try {
    const parsed = JSON.parse(rawText) as
      | { format?: string; state?: CloudStateSnapshot }
      | CloudStateSnapshot;
    const candidate =
      parsed &&
      typeof parsed === "object" &&
      "state" in parsed &&
      parsed.state &&
      typeof parsed.state === "object"
        ? parsed.state
        : (parsed as CloudStateSnapshot);

    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
      return { ok: false, error: "备份文件格式不正确，请上传从本应用导出的 JSON 文件。" };
    }

    applyMergedCloudSnapshot(candidate);
    if (cloudSyncEnabled) {
      await pushCloudSnapshotNow();
    }

    const merged = buildLocalSnapshot();
    return {
      ok: true,
      stats: {
        weapons: merged.masteredWeaponIds?.length ?? 0,
        words777: merged.spelling777Memory?.masteredIds?.length ?? 0,
        reviewItems: Object.keys(merged.ebbinghausMap ?? {}).length,
        days: Object.keys(merged.dailyLogs ?? {}).length,
      },
    };
  } catch {
    return { ok: false, error: "无法解析该文件，请确认它是有效的 JSON 备份文件。" };
  }
}

function readFlowRunCountSnapshot(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_FLOW_RUNS);
    const num = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(num) && num >= 0 ? num : 0;
  } catch {
    return 0;
  }
}

function readModeSnapshot(): EnergyMode {
  if (typeof window === "undefined") return "normal";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MODE);
    return raw === "tired" ? "tired" : "normal";
  } catch {
    return "normal";
  }
}

function readTodayKeySnapshot(): string {
  if (typeof window === "undefined") return "";
  return formatLocalDateKey(new Date());
}

export function useFlowStore() {
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(currentSyncStatus);
  const [syncCapabilities, setSyncCapabilities] = useState<SyncCapabilitiesState>(
    currentSyncCapabilities
  );
  const savedPassphrase = useSyncExternalStore(
    subscribeStore,
    readStoredPassphrase,
    () => ""
  );

  useEffect(() => {
    syncStatusListeners.add(setSyncStatus);
    syncCapabilitiesListeners.add(setSyncCapabilities);
    void initCloudSyncOnce();
    return () => {
      syncStatusListeners.delete(setSyncStatus);
      syncCapabilitiesListeners.delete(setSyncCapabilities);
    };
  }, []);

  const wins = useSyncExternalStore(subscribeStore, () => winsStore.read(), () => EMPTY_WINS);
  const customPairs = useSyncExternalStore(
    subscribeStore,
    () => customPairsStore.read(),
    () => EMPTY_PAIRS
  );
  const masteredPairIds = useSyncExternalStore(
    subscribeStore,
    () => masteredPairsStore.read(),
    () => EMPTY_IDS
  );
  const reviewPairIds = useSyncExternalStore(
    subscribeStore,
    () => reviewPairsStore.read(),
    () => EMPTY_IDS
  );
  const seenPairIds = useSyncExternalStore(
    subscribeStore,
    () => seenPairsStore.read(),
    () => EMPTY_IDS
  );
  const writingDrafts = useSyncExternalStore(
    subscribeStore,
    () => writingDraftsStore.read(),
    () => EMPTY_DRAFTS
  );
  const writingHistory = useSyncExternalStore(
    subscribeStore,
    () => writingHistoryStore.read(),
    () => EMPTY_WRITING_HISTORY
  );
  const listeningMemory = useSyncExternalStore(
    subscribeStore,
    () => listeningMemStore.read(),
    () => EMPTY_LISTENING_MEM
  );
  const speakingMemory = useSyncExternalStore(
    subscribeStore,
    () => speakingMemStore.read(),
    () => EMPTY_SPEAKING_MEM
  );
  const masteredWeaponIds = useSyncExternalStore(
    subscribeStore,
    () => masteredWeaponsStore.read(),
    () => EMPTY_IDS
  );
  const weaponMemory = useSyncExternalStore(
    subscribeStore,
    () => weaponMemStore.read(),
    () => EMPTY_WEAPON_MEM
  );
  const spelling777Memory = useSyncExternalStore(
    subscribeStore,
    () => spelling777Store.read(),
    () => EMPTY_SPELLING_777_MEM
  );
  const rawDailyLogs = useSyncExternalStore(
    subscribeStore,
    () => dailyLogsStore.read(),
    () => EMPTY_DAILY_LOGS
  );
  const resumeState = useSyncExternalStore(
    subscribeStore,
    () => resumeStore.read(),
    () => EMPTY_RESUME
  );
  const rawEbbinghausMap = useSyncExternalStore(
    subscribeStore,
    () => ebbinghausStore.read(),
    () => EMPTY_EBBINGHAUS
  );
  const energyMode = useSyncExternalStore(
    subscribeStore,
    readModeSnapshot,
    () => "normal" as EnergyMode
  );
  const flowRunCount = useSyncExternalStore(
    subscribeStore,
    readFlowRunCountSnapshot,
    () => 0
  );
  const todayKey = useSyncExternalStore(
    () => () => {},
    readTodayKeySnapshot,
    () => ""
  );

  const dailyLogs = useMemo(
    () =>
      buildEffectiveDailyLogs({
        explicitLogs: rawDailyLogs,
        todayKey,
        wins,
        masteredWeaponIds,
        weaponMemory,
        spelling777Memory,
        writingHistory,
        speakingMemory,
        listeningMemory,
        masteredPairIds,
        reviewPairIds,
        customPairs,
      }),
    [
      rawDailyLogs,
      todayKey,
      wins,
      masteredWeaponIds,
      weaponMemory,
      spelling777Memory,
      writingHistory,
      speakingMemory,
      listeningMemory,
      masteredPairIds,
      reviewPairIds,
      customPairs,
    ]
  );

  const ebbinghausMap = useMemo(
    () =>
      buildEffectiveEbbinghausMap({
        stored: rawEbbinghausMap,
        todayKey,
        masteredWeaponIds,
        weaponMemory,
        spelling777MissedIds: spelling777Memory.missedIds,
      }),
    [rawEbbinghausMap, todayKey, masteredWeaponIds, weaponMemory, spelling777Memory.missedIds]
  );

  const mutateTodayLog = useCallback(
    (updater: (log: DailyStudyLog, nowIso: string) => DailyStudyLog) => {
      const now = new Date();
      const dateKey = formatLocalDateKey(now);
      const prev = dailyLogsStore.read();
      const cur = prev[dateKey] ?? createEmptyDailyLog(dateKey);
      const nextLog = updater(cur, now.toISOString());
      dailyLogsStore.write({ ...prev, [dateKey]: nextLog });
    },
    []
  );

  const logDailyListening = useCallback(
    (item: Omit<DailyListeningItem, "updatedAt">) => {
      mutateTodayLog((log, nowIso) => ({
        ...log,
        listening: upsertById(log.listening, { ...item, updatedAt: nowIso }),
      }));
    },
    [mutateTodayLog]
  );

  const logDailyVocab = useCallback(
    (item: Omit<DailyVocabItem, "updatedAt">) => {
      mutateTodayLog((log, nowIso) => ({
        ...log,
        vocab: upsertById(log.vocab, { ...item, updatedAt: nowIso }),
      }));
    },
    [mutateTodayLog]
  );

  const logDailySpeaking = useCallback(
    (item: Omit<DailySpeakingItem, "updatedAt">) => {
      mutateTodayLog((log, nowIso) => ({
        ...log,
        speaking: mergeSpeakingItems(log.speaking, [
          { ...item, updatedAt: nowIso },
        ]),
      }));
    },
    [mutateTodayLog]
  );

  // Append a new voice recording take to ANY date's speaking entry without overwriting history
  const appendSpeakingTake = useCallback(
    (
      dateKey: string,
      itemMeta: {
        id: string;
        title: string;
        sentence?: string;
        status?: "fluent" | "shaky";
      },
      take: Omit<SpeakingRecordingTake, "recordedAt">
    ) => {
      const nowIso = new Date().toISOString();
      const targetKey = dateKey || formatLocalDateKey(new Date());
      const prevAll = dailyLogsStore.read();
      const curLog = prevAll[targetKey] ?? createEmptyDailyLog(targetKey);
      const existing = curLog.speaking.find((x) => x.id === itemMeta.id);
      const prevTakes = existing ? getSpeakingTakes(existing) : [];
      const newTake: SpeakingRecordingTake = {
        ...take,
        recordedAt: nowIso,
      };
      const nextTakes = [
        ...prevTakes.filter((t) => t.recordingId !== newTake.recordingId),
        newTake,
      ];
      const nextItem: DailySpeakingItem = {
        id: itemMeta.id,
        title: existing?.title || itemMeta.title,
        sentence: existing?.sentence || itemMeta.sentence,
        recordingId: newTake.recordingId,
        durationSec: newTake.durationSec,
        recordings: nextTakes,
        status: newTake.rating ?? itemMeta.status ?? existing?.status ?? "fluent",
        updatedAt: nowIso,
      };
      const nextLog: DailyStudyLog = {
        ...curLog,
        speaking: upsertById(curLog.speaking, nextItem),
      };
      dailyLogsStore.write({ ...prevAll, [targetKey]: nextLog });
    },
    []
  );

  const rateSpeakingTake = useCallback(
    (
      dateKey: string,
      itemId: string,
      recordingId: string,
      rating: "fluent" | "shaky",
      fallbackMeta?: { title: string; sentence?: string; durationSec?: number }
    ) => {
      const nowIso = new Date().toISOString();
      const targetKey = dateKey || formatLocalDateKey(new Date());
      const prevAll = dailyLogsStore.read();
      const curLog = prevAll[targetKey] ?? createEmptyDailyLog(targetKey);
      const existing = curLog.speaking.find((x) => x.id === itemId);
      const prevTakes = existing ? getSpeakingTakes(existing) : [];
      const hasTake = prevTakes.some((t) => t.recordingId === recordingId);
      const nextTakes: SpeakingRecordingTake[] = hasTake
        ? prevTakes.map((t) =>
            t.recordingId === recordingId ? { ...t, rating } : t
          )
        : [
            ...prevTakes,
            {
              recordingId,
              durationSec: fallbackMeta?.durationSec ?? 0,
              recordedAt: nowIso,
              rating,
            },
          ];
      const nextItem: DailySpeakingItem = {
        id: itemId,
        title: existing?.title || fallbackMeta?.title || "口语补录",
        sentence: existing?.sentence || fallbackMeta?.sentence,
        recordingId,
        durationSec:
          nextTakes.find((t) => t.recordingId === recordingId)?.durationSec ??
          existing?.durationSec,
        recordings: nextTakes,
        status: rating,
        updatedAt: nowIso,
      };
      dailyLogsStore.write({
        ...prevAll,
        [targetKey]: {
          ...curLog,
          speaking: upsertById(curLog.speaking, nextItem),
        },
      });
    },
    []
  );

  const logDailyWriting = useCallback(
    (item: Omit<DailyWritingItem, "updatedAt">) => {
      mutateTodayLog((log, nowIso) => ({
        ...log,
        writing: upsertById(log.writing, { ...item, updatedAt: nowIso }),
      }));
    },
    [mutateTodayLog]
  );

  const updateResumeState = useCallback((patch: Partial<StudyResumeState>) => {
    const prev = resumeStore.read();
    const next = { ...prev, ...patch };
    if (
      prev.lastWeaponId === next.lastWeaponId &&
      prev.last777Day === next.last777Day &&
      prev.last777Scope === next.last777Scope
    ) {
      return;
    }
    resumeStore.write(next);
  }, []);

  const setEnergyMode = useCallback((mode: EnergyMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY_MODE, mode);
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // ignore
    }
  }, []);

  const incrementFlowRun = useCallback(() => {
    try {
      const next = readFlowRunCountSnapshot() + 1;
      window.localStorage.setItem(STORAGE_KEY_FLOW_RUNS, String(next));
      window.dispatchEvent(new Event(STORE_EVENT));
      return next;
    } catch {
      return 1;
    }
  }, []);

  const addWin = useCallback(
    (title: string, category: SkillCategory, note?: string, playSound = true) => {
      const now = new Date();
      const entry: FlowWin = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        category,
        createdAt: now.toISOString(),
        dateKey: formatLocalDateKey(now),
        note,
      };
      const prev = winsStore.read();
      winsStore.write([entry, ...prev].slice(0, 180));
      if (playSound) {
        audioEngine.playSuccessChime();
      }
      return entry;
    },
    []
  );

  const removeWin = useCallback((id: string) => {
    const prev = winsStore.read();
    winsStore.write(prev.filter((w) => w.id !== id));
  }, []);

  const addCustomPair = useCallback(
    (plain: string, academic: string, zh: string, memoryHook?: string) => {
      const entry: ParaphrasePair = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        plain: plain.trim(),
        academic: academic.trim(),
        zh: zh.trim() || "我的自建替换词",
        usageTip: "来自你的个人 777 词汇 / 剑雅积累",
        memoryHook: memoryHook?.trim() || undefined,
      };
      const prev = customPairsStore.read();
      customPairsStore.write([entry, ...prev].slice(0, 120));
      const seen = seenPairsStore.read();
      if (!seen.includes(entry.id)) {
        seenPairsStore.write([entry.id, ...seen]);
      }
      audioEngine.playSuccessChime();
      return entry;
    },
    []
  );

  const markPairsSeen = useCallback((ids: string[]) => {
    const prev = seenPairsStore.read();
    const missing = ids.filter((id) => !prev.includes(id));
    if (missing.length > 0) {
      seenPairsStore.write([...missing, ...prev]);
    }
  }, []);

  const toggleMasteredPair = useCallback((id: string, forceMastered?: boolean) => {
    const prev = masteredPairsStore.read();
    const exists = prev.includes(id);
    const shouldAdd = forceMastered !== undefined ? forceMastered : !exists;
    const next = shouldAdd
      ? exists
        ? prev
        : [id, ...prev]
      : prev.filter((item) => item !== id);
    masteredPairsStore.write(next);

    const prevReview = reviewPairsStore.read();
    if (shouldAdd) {
      if (prevReview.includes(id)) {
        reviewPairsStore.write(prevReview.filter((item) => item !== id));
      }
    } else if (!prevReview.includes(id)) {
      reviewPairsStore.write([id, ...prevReview]);
    }
  }, []);

  const markPairForReview = useCallback((id: string) => {
    const prevSeen = seenPairsStore.read();
    if (!prevSeen.includes(id)) {
      seenPairsStore.write([id, ...prevSeen]);
    }
    const prevMastered = masteredPairsStore.read();
    if (prevMastered.includes(id)) {
      masteredPairsStore.write(prevMastered.filter((item) => item !== id));
    }
    const prevReview = reviewPairsStore.read();
    if (!prevReview.includes(id)) {
      reviewPairsStore.write([id, ...prevReview]);
    }
  }, []);

  const setWritingDraft = useCallback((essayId: string, text: string) => {
    const prev = writingDraftsStore.read();
    if (prev[essayId] === text) return;
    writingDraftsStore.write({ ...prev, [essayId]: text });
  }, []);

  const saveWritingEntry = useCallback(
    (essayId: string, essayTitle: string, taskType: "Task 1" | "Task 2", text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const wordCount = trimmed.split(/\s+/).length;
      const now = new Date().toISOString();
      const prev = writingHistoryStore.read();
      const existing = prev.find((e) => e.essayId === essayId);
      const entry: SavedWritingEntry = {
        id: existing?.id ?? `wr-${Date.now()}`,
        essayId,
        essayTitle,
        taskType,
        text: trimmed,
        wordCount,
        updatedAt: now,
      };
      const next = [entry, ...prev.filter((e) => e.essayId !== essayId)].slice(0, 80);
      writingHistoryStore.write(next);

      logDailyWriting({
        id: `essay-${essayId}`,
        title: `${taskType} · ${essayTitle}`,
        expression: `完成写作段落（${wordCount} 词）`,
        sampleSentence: trimmed.slice(0, 140),
        status: "mastered",
      });
    },
    [logDailyWriting]
  );

  const removeWritingEntry = useCallback((id: string) => {
    const prev = writingHistoryStore.read();
    writingHistoryStore.write(prev.filter((e) => e.id !== id));
  }, []);

  const recordListeningAttempt = useCallback((itemId: string, isCorrect: boolean) => {
    const prev = listeningMemStore.read();
    if (isCorrect) {
      const masteredIds = prev.masteredIds.includes(itemId)
        ? prev.masteredIds
        : [itemId, ...prev.masteredIds];
      const missedIds = prev.missedIds.filter((id) => id !== itemId);
      listeningMemStore.write({ masteredIds, missedIds });
    } else {
      const missedIds = prev.missedIds.includes(itemId)
        ? prev.missedIds
        : [itemId, ...prev.missedIds];
      listeningMemStore.write({ masteredIds: prev.masteredIds, missedIds });
    }
  }, []);

  const setSpeakingNote = useCallback((topicId: string, note: string) => {
    const prev = speakingMemStore.read();
    const cur = prev[topicId] ?? { note: "", practiceCount: 0 };
    if (cur.note === note) return;
    speakingMemStore.write({
      ...prev,
      [topicId]: { ...cur, note },
    });
  }, []);

  const recordSpeakingPractice = useCallback((topicId: string) => {
    const prev = speakingMemStore.read();
    const cur = prev[topicId] ?? { note: "", practiceCount: 0 };
    speakingMemStore.write({
      ...prev,
      [topicId]: {
        ...cur,
        practiceCount: cur.practiceCount + 1,
        lastPracticedAt: new Date().toISOString(),
      },
    });
  }, []);

  const recordWeaponShell = useCallback((weaponId: string, shellId: string) => {
    const prev = weaponMemStore.read();
    const cur = prev[weaponId] ?? { completedShellIds: [], reviewCount: 0 };
    if (cur.completedShellIds.includes(shellId)) return;
    weaponMemStore.write({
      ...prev,
      [weaponId]: {
        ...cur,
        completedShellIds: [...cur.completedShellIds, shellId],
      },
    });
  }, []);

  const saveWeaponCustomSentence = useCallback((weaponId: string, sentence: string) => {
    const trimmed = sentence.trim();
    const prev = weaponMemStore.read();
    const cur = prev[weaponId] ?? { completedShellIds: [], reviewCount: 0 };
    if (cur.customSentence === trimmed) return;
    weaponMemStore.write({
      ...prev,
      [weaponId]: {
        ...cur,
        customSentence: trimmed,
      },
    });
  }, []);

  const markWeaponMastered = useCallback((weaponId: string) => {
    const prevIds = masteredWeaponsStore.read();
    if (!prevIds.includes(weaponId)) {
      masteredWeaponsStore.write([weaponId, ...prevIds]);
    }
    const nowIso = new Date().toISOString();
    const today = formatLocalDateKey(new Date());
    const prevMem = weaponMemStore.read();
    const cur = prevMem[weaponId] ?? { completedShellIds: [], reviewCount: 0 };
    weaponMemStore.write({
      ...prevMem,
      [weaponId]: {
        ...cur,
        reviewCount: cur.reviewCount + 1,
        lastMasteredAt: nowIso,
      },
    });

    // Automatically place this weapon on the Ebbinghaus spaced-repetition curve
    const prevEb = ebbinghausStore.read();
    const ebKey = `weapon:${weaponId}`;
    const curEb = prevEb[ebKey];
    ebbinghausStore.write({
      ...prevEb,
      [ebKey]: curEb
        ? computeNextRecordAfterReview(curEb, "easy", today)
        : {
            id: ebKey,
            kind: "weapon",
            refId: weaponId,
            stage: 0,
            nextReviewDate: addDaysToDateKey(today, 1),
            lastReviewedAt: nowIso,
            wrongCount: 0,
            reviewCount: 1,
            reason: "一招吃透 · 遗忘曲线巩固",
          },
    });
  }, []);

  const toggleWeaponMastered = useCallback((weaponId: string) => {
    const prevIds = masteredWeaponsStore.read();
    if (prevIds.includes(weaponId)) {
      masteredWeaponsStore.write(prevIds.filter((id) => id !== weaponId));
    } else {
      masteredWeaponsStore.write([weaponId, ...prevIds]);
    }
  }, []);

  const recordWeaponQuickReview = useCallback((weaponId: string) => {
    const prevMem = weaponMemStore.read();
    const cur = prevMem[weaponId] ?? { completedShellIds: [], reviewCount: 0 };
    weaponMemStore.write({
      ...prevMem,
      [weaponId]: {
        ...cur,
        reviewCount: cur.reviewCount + 1,
        lastMasteredAt: new Date().toISOString(),
      },
    });
    audioEngine.playSuccessChime();
  }, []);

  const recordSpelling777Attempt = useCallback(
    (
      wordId: string,
      isCorrect: boolean,
      meta?: { word: string; meaning: string; day: number; wrongInput?: string }
    ) => {
      const prev = spelling777Store.read();
      const wasPreviouslyMissed = prev.missedIds.includes(wordId);
      const nowIso = new Date().toISOString();
      const today = formatLocalDateKey(new Date());
      const prevEb = ebbinghausStore.read();
      const ebKey = `777:${wordId}`;
      const existingEb = prevEb[ebKey];

      if (isCorrect) {
        const masteredIds = prev.masteredIds.includes(wordId)
          ? prev.masteredIds
          : [wordId, ...prev.masteredIds];
        const missedIds = prev.missedIds.filter((id) => id !== wordId);
        spelling777Store.write({ masteredIds, missedIds });
        audioEngine.playSuccessChime();

        // Key feature: ANY 777 word that took multiple tries (wrong at least once!)
        // stays on the Ebbinghaus review curve (1d -> 2d -> 4d -> 7d -> 15d -> 30d)!
        if (wasPreviouslyMissed || (existingEb && existingEb.wrongCount > 0)) {
          const wrongCount = Math.max(existingEb?.wrongCount ?? 0, wasPreviouslyMissed ? 1 : 0);
          ebbinghausStore.write({
            ...prevEb,
            [ebKey]: {
              id: ebKey,
              kind: "spelling777",
              refId: wordId,
              stage: existingEb ? Math.min(existingEb.stage + 1, 6) : 1,
              nextReviewDate: addDaysToDateKey(today, 1),
              lastReviewedAt: nowIso,
              wrongCount,
              reviewCount: (existingEb?.reviewCount ?? 0) + 1,
              reason: `听写错 ${wrongCount} 次后拼对 · 遗忘曲线跟踪`,
            },
          });
        }
      } else {
        const missedIds = prev.missedIds.includes(wordId)
          ? prev.missedIds
          : [wordId, ...prev.missedIds];
        spelling777Store.write({ masteredIds: prev.masteredIds, missedIds });

        // Immediately add/reset to Ebbinghaus stage 0 due today
        const nextWrong = (existingEb?.wrongCount ?? 0) + 1;
        ebbinghausStore.write({
          ...prevEb,
          [ebKey]: {
            id: ebKey,
            kind: "spelling777",
            refId: wordId,
            stage: 0,
            nextReviewDate: today,
            lastReviewedAt: nowIso,
            wrongCount: nextWrong,
            reviewCount: existingEb?.reviewCount ?? 0,
            reason: `777 听写曾拼错 ${nextWrong} 次`,
          },
        });
      }

      if (meta) {
        logDailyListening({
          id: `777-${wordId}`,
          kind: "777",
          label: meta.word,
          detail: `Day ${meta.day} · ${meta.meaning}`,
          status: isCorrect ? "correct" : "wrong",
          wrongInput: isCorrect ? undefined : meta.wrongInput,
        });
        logDailyVocab({
          id: `777v-${wordId}`,
          phrase: meta.word,
          meaning: meta.meaning,
          status: isCorrect ? "mastered" : "shaky",
          source: "777",
        });
      }
    },
    [logDailyListening, logDailyVocab]
  );

  const completeEbbinghausReview = useCallback(
    (
      record: EbbinghausRecord,
      outcome: "easy" | "hard" | "forgot",
      meta?: { title: string; meaning: string; day?: number; wrongInput?: string }
    ) => {
      const today = formatLocalDateKey(new Date());
      const nextRec = computeNextRecordAfterReview(record, outcome, today);
      const prevEb = ebbinghausStore.read();
      ebbinghausStore.write({
        ...prevEb,
        [record.id]: nextRec,
      });

      if (outcome === "easy") {
        audioEngine.playSuccessChime();
      }

      // Keep 777 mastered/missed sets & daily check-in log in sync
      if (record.kind === "spelling777") {
        const prev777 = spelling777Store.read();
        if (outcome === "easy") {
          const masteredIds = prev777.masteredIds.includes(record.refId)
            ? prev777.masteredIds
            : [record.refId, ...prev777.masteredIds];
          const missedIds = prev777.missedIds.filter((id) => id !== record.refId);
          spelling777Store.write({ masteredIds, missedIds });
        } else if (outcome === "forgot") {
          const missedIds = prev777.missedIds.includes(record.refId)
            ? prev777.missedIds
            : [record.refId, ...prev777.missedIds];
          spelling777Store.write({ masteredIds: prev777.masteredIds, missedIds });
        }
        if (meta) {
          logDailyListening({
            id: `777-${record.refId}`,
            kind: "777",
            label: meta.title,
            detail: `遗忘曲线复习 · ${meta.meaning}`,
            status: outcome === "forgot" ? "wrong" : "correct",
            wrongInput: outcome === "forgot" ? meta.wrongInput : undefined,
          });
          logDailyVocab({
            id: `777v-${record.refId}`,
            phrase: meta.title,
            meaning: meta.meaning,
            status: outcome === "easy" ? "mastered" : "shaky",
            source: "777",
          });
        }
      } else if (record.kind === "weapon") {
        const prevMem = weaponMemStore.read();
        const cur = prevMem[record.refId] ?? { completedShellIds: [], reviewCount: 0 };
        weaponMemStore.write({
          ...prevMem,
          [record.refId]: {
            ...cur,
            reviewCount: cur.reviewCount + 1,
            lastMasteredAt: new Date().toISOString(),
          },
        });
        if (meta) {
          logDailyVocab({
            id: `weapon-${record.refId}`,
            phrase: meta.title,
            meaning: meta.meaning,
            status: outcome === "easy" ? "mastered" : "shaky",
            source: "weapon",
          });
        }
      }
      return nextRec;
    },
    [logDailyListening, logDailyVocab]
  );

  const todayWins = todayKey ? wins.filter((w) => w.dateKey === todayKey) : EMPTY_WINS;

  const activeDatesSet = new Set<string>([
    ...wins.map((w) => w.dateKey),
    ...Object.entries(dailyLogs)
      .filter(
        ([, l]) =>
          l.listening.length > 0 ||
          l.vocab.length > 0 ||
          l.speaking.length > 0 ||
          l.writing.length > 0
      )
      .map(([k]) => k),
  ]);

  let streakDays = 0;
  if (todayKey && activeDatesSet.size > 0) {
    const uniqueDays = Array.from(activeDatesSet).sort().reverse();
    const [y, m, d] = todayKey.split("-").map(Number);
    const check = new Date(y, m - 1, d);
    const yesterday = new Date(check);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = formatLocalDateKey(yesterday);

    let cursor: Date | null = null;
    if (uniqueDays.includes(todayKey)) {
      cursor = new Date(check);
    } else if (uniqueDays.includes(yesterdayStr)) {
      cursor = yesterday;
    }

    if (cursor) {
      while (uniqueDays.includes(formatLocalDateKey(cursor))) {
        streakDays += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    }
  }

  return {
    wins,
    todayWins,
    todayKey,
    streakDays,
    syncStatus,
    syncCapabilities,
    hasSavedPassphrase: savedPassphrase.length > 0,
    energyMode,
    setEnergyMode,
    addWin,
    removeWin,
    customPairs,
    addCustomPair,
    masteredPairIds,
    reviewPairIds,
    seenPairIds,
    markPairsSeen,
    toggleMasteredPair,
    markPairForReview,
    writingDrafts,
    setWritingDraft,
    writingHistory,
    saveWritingEntry,
    removeWritingEntry,
    listeningMemory,
    recordListeningAttempt,
    speakingMemory,
    setSpeakingNote,
    recordSpeakingPractice,
    flowRunCount,
    incrementFlowRun,
    masteredWeaponIds,
    weaponMemory,
    recordWeaponShell,
    saveWeaponCustomSentence,
    markWeaponMastered,
    toggleWeaponMastered,
    recordWeaponQuickReview,
    spelling777Memory,
    recordSpelling777Attempt,
    dailyLogs,
    logDailyListening,
    logDailyVocab,
    logDailySpeaking,
    appendSpeakingTake,
    rateSpeakingTake,
    logDailyWriting,
    resumeState,
    updateResumeState,
    ebbinghausMap,
    completeEbbinghausReview,
  };
}
