import { MASTERY_WEAPONS } from "@/data/mastery-weapons";
import { LISTENING_777_WORDS } from "@/data/listening-777";

export type EbbinghausKind = "weapon" | "spelling777";

/**
 * Standard Ebbinghaus spaced-repetition intervals (in days):
 * Stage 0: Day +1 (first consolidation after sleep)
 * Stage 1: Day +2
 * Stage 2: Day +4
 * Stage 3: Day +7
 * Stage 4: Day +15
 * Stage 5: Day +30
 * Stage 6+: Long-term memory locked (gentle 45-day maintenance)
 */
export const EBBINGHAUS_INTERVALS_DAYS = [1, 2, 4, 7, 15, 30] as const;

export const EBBINGHAUS_STAGE_LABELS = [
  "第 1 天 · 首次防遗忘",
  "第 2 天 · 二次强化",
  "第 4 天 · 短期转中期",
  "第 7 天 · 一周验收",
  "第 15 天 · 半月巩固",
  "第 30 天 · 长期锁死",
  "已进长期记忆",
] as const;

export interface EbbinghausRecord {
  id: string; // e.g. "weapon:w-1" or "777:d03-190"
  kind: EbbinghausKind;
  refId: string; // weapon.id or word.id
  stage: number; // 0..6
  nextReviewDate: string; // YYYY-MM-DD local
  lastReviewedAt: string; // ISO string
  wrongCount: number; // how many times missed/spelled wrong (>0 means "曾错/多遍才对")
  reviewCount: number;
  reason?: string; // e.g. "听写错 2 次后拼对" or "口语卡壳" or "一招吃透已学"
}

export interface ResolvedReviewItem {
  record: EbbinghausRecord;
  title: string;
  subtitle: string;
  meaning: string;
  audioText: string;
  extraTip?: string;
  altSpelling?: string;
  speakingSentence?: string;
  customSentence?: string;
  paraphraseHint?: string;
  tag: string;
  isOverdue: boolean;
  isDueToday: boolean;
  daysUntilDue: number;
}

const WEAPON_MAP = new Map(MASTERY_WEAPONS.map((w) => [w.id, w]));
const WORD_777_MAP = new Map(LISTENING_777_WORDS.map((w) => [w.id, w]));

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return dateKey;
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
    dt.getDate()
  ).padStart(2, "0")}`;
}

export function diffDaysBetweenKeys(fromKey: string, toKey: string): number {
  const [y1, m1, d1] = fromKey.split("-").map(Number);
  const [y2, m2, d2] = toKey.split("-").map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const t1 = new Date(y1, m1 - 1, d1).getTime();
  const t2 = new Date(y2, m2 - 1, d2).getTime();
  return Math.round((t2 - t1) / (24 * 60 * 60 * 1000));
}

export function getIntervalForStage(stage: number): number {
  if (stage < 0) return EBBINGHAUS_INTERVALS_DAYS[0];
  if (stage >= EBBINGHAUS_INTERVALS_DAYS.length) return 45;
  return EBBINGHAUS_INTERVALS_DAYS[stage];
}

export function getStageLabel(stage: number): string {
  const clamped = Math.max(0, Math.min(stage, EBBINGHAUS_STAGE_LABELS.length - 1));
  return EBBINGHAUS_STAGE_LABELS[clamped];
}

export function computeNextRecordAfterReview(
  prev: EbbinghausRecord,
  outcome: "easy" | "hard" | "forgot",
  todayKey: string
): EbbinghausRecord {
  const nowIso = new Date().toISOString();
  if (outcome === "easy") {
    const nextStage = Math.min(prev.stage + 1, EBBINGHAUS_INTERVALS_DAYS.length);
    const interval = getIntervalForStage(prev.stage);
    return {
      ...prev,
      stage: nextStage,
      nextReviewDate: addDaysToDateKey(todayKey, interval),
      lastReviewedAt: nowIso,
      reviewCount: prev.reviewCount + 1,
    };
  }
  if (outcome === "hard") {
    // Stay at current stage, schedule tomorrow so it consolidates without overwhelming
    return {
      ...prev,
      nextReviewDate: addDaysToDateKey(todayKey, 1),
      lastReviewedAt: nowIso,
      reviewCount: prev.reviewCount + 1,
    };
  }
  // forgot: reset to stage 0, review again tomorrow
  return {
    ...prev,
    stage: 0,
    nextReviewDate: addDaysToDateKey(todayKey, 1),
    lastReviewedAt: nowIso,
    wrongCount: prev.wrongCount + 1,
    reviewCount: prev.reviewCount + 1,
  };
}

export function mergeEbbinghausMaps(
  local: Record<string, EbbinghausRecord> = {},
  remote: Record<string, EbbinghausRecord> = {}
): Record<string, EbbinghausRecord> {
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  const out: Record<string, EbbinghausRecord> = {};
  for (const k of keys) {
    const l = local[k];
    const r = remote[k];
    if (!l) {
      out[k] = r;
    } else if (!r) {
      out[k] = l;
    } else {
      const newer = l.lastReviewedAt >= r.lastReviewedAt ? l : r;
      const older = l.lastReviewedAt >= r.lastReviewedAt ? r : l;
      out[k] = {
        ...newer,
        wrongCount: Math.max(l.wrongCount, r.wrongCount),
        reviewCount: Math.max(l.reviewCount, r.reviewCount),
        reason: newer.reason || older.reason,
      };
    }
  }
  return out;
}

function isoToLocalKey(iso: string | undefined, fallback: string): string {
  if (!iso) return fallback;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return fallback;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export interface EbbinghausBackfillInput {
  stored: Record<string, EbbinghausRecord>;
  todayKey: string;
  masteredWeaponIds: string[];
  weaponMemory: Record<
    string,
    {
      completedShellIds: string[];
      customSentence?: string;
      reviewCount: number;
      lastMasteredAt?: string;
    }
  >;
  spelling777MissedIds: string[];
}

/**
 * Ensures any already-mastered weapons and currently-missed 777 words
 * automatically appear on the user's Ebbinghaus timeline without losing manual schedule state.
 */
export function buildEffectiveEbbinghausMap(
  input: EbbinghausBackfillInput
): Record<string, EbbinghausRecord> {
  const { stored, todayKey, masteredWeaponIds, weaponMemory, spelling777MissedIds } = input;
  if (!todayKey) return stored;

  const out: Record<string, EbbinghausRecord> = { ...stored };

  // 1. Backfill mastered weapons that aren't in the Ebbinghaus schedule yet
  for (const wId of masteredWeaponIds) {
    const key = `weapon:${wId}`;
    if (out[key]) continue;
    const mem = weaponMemory[wId];
    const baseDate = isoToLocalKey(mem?.lastMasteredAt, todayKey);
    const stage = Math.min(Math.max((mem?.reviewCount ?? 1) - 1, 0), 5);
    const interval = getIntervalForStage(stage);
    out[key] = {
      id: key,
      kind: "weapon",
      refId: wId,
      stage,
      nextReviewDate: addDaysToDateKey(baseDate, interval),
      lastReviewedAt: mem?.lastMasteredAt ?? `${baseDate}T12:00:00.000Z`,
      wrongCount: 0,
      reviewCount: mem?.reviewCount ?? 1,
      reason: "一招吃透 · 遗忘曲线巩固",
    };
  }

  // 2. Ensure currently missed 777 words are ALWAYS scheduled as due immediately (today)
  for (const wordId of spelling777MissedIds) {
    const key = `777:${wordId}`;
    const existing = out[key];
    if (!existing) {
      out[key] = {
        id: key,
        kind: "spelling777",
        refId: wordId,
        stage: 0,
        nextReviewDate: todayKey,
        lastReviewedAt: `${todayKey}T12:00:00.000Z`,
        wrongCount: 1,
        reviewCount: 0,
        reason: "777 听写错词 · 急需重拼",
      };
    } else if (existing.nextReviewDate > todayKey) {
      out[key] = {
        ...existing,
        stage: 0,
        nextReviewDate: todayKey,
      };
    }
  }

  return out;
}

export function resolveReviewItems(
  map: Record<string, EbbinghausRecord>,
  todayKey: string,
  weaponMemory: Record<string, { customSentence?: string }>
): ResolvedReviewItem[] {
  if (!todayKey) return [];
  const items: ResolvedReviewItem[] = [];

  for (const rec of Object.values(map)) {
    const daysUntilDue = diffDaysBetweenKeys(todayKey, rec.nextReviewDate);
    const isOverdue = daysUntilDue < 0;
    const isDueToday = daysUntilDue === 0;

    if (rec.kind === "weapon") {
      const w = WEAPON_MAP.get(rec.refId);
      if (!w) continue;
      const defaultEnding = w.speakingRescue.swapEndings[0]?.en ?? "";
      items.push({
        record: rec,
        title: w.phrase,
        subtitle: `第 ${w.num} 招 · ${w.theme}`,
        meaning: w.meaningZh,
        audioText: w.phrase,
        extraTip: `替代大白话：${w.replacePlain} ｜ 听力替换：${w.listeningDrill.paraphraseExamEn}`,
        speakingSentence: `${w.speakingRescue.beats[0].en} ${w.speakingRescue.beats[1].en} ${defaultEnding}`.trim(),
        customSentence: weaponMemory[w.id]?.customSentence,
        paraphraseHint: w.listeningDrill.paraphraseExamEn,
        tag: "一招吃透",
        isOverdue,
        isDueToday,
        daysUntilDue,
      });
    } else {
      const word = WORD_777_MAP.get(rec.refId);
      if (!word) continue;
      items.push({
        record: rec,
        title: word.word,
        subtitle: `777 听写 · Day ${word.day}${word.subtopic ? ` · ${word.subtopic}` : ""}`,
        meaning: word.meaning,
        audioText: word.word,
        extraTip: word.tip,
        altSpelling: word.alt,
        tag: rec.wrongCount > 0 ? `曾拼错 ${rec.wrongCount} 次` : "777 听写",
        isOverdue,
        isDueToday,
        daysUntilDue,
      });
    }
  }

  // Sort: overdue & due today first, hard spelling words (wrongCount > 0) prioritized, then soonest date
  return items.sort((a, b) => {
    if (a.daysUntilDue !== b.daysUntilDue) return a.daysUntilDue - b.daysUntilDue;
    if (a.record.wrongCount !== b.record.wrongCount) {
      return b.record.wrongCount - a.record.wrongCount;
    }
    return a.record.stage - b.record.stage;
  });
}

export function formatShortDateZh(dateKey: string, todayKey: string): string {
  const diff = diffDaysBetweenKeys(todayKey, dateKey);
  if (diff < 0) return `已逾期 ${Math.abs(diff)} 天`;
  if (diff === 0) return "今天";
  if (diff === 1) return "明天";
  if (diff === 2) return "后天";
  const [, m, d] = dateKey.split("-").map(Number);
  return `${m}月${d}日（${diff}天后）`;
}
