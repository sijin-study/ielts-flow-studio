import { MASTERY_WEAPONS } from "@/data/mastery-weapons";
import { LISTENING_777_WORDS } from "@/data/listening-777";
import {
  LISTENING_SPOT_ITEMS,
  PARAPHRASE_ROUNDS,
  SPEAKING_TOPICS,
  type ParaphrasePair,
} from "@/data/ielts-content";

export interface DailyListeningItem {
  id: string;
  kind: "777" | "paraphrase" | "weapon";
  label: string;
  detail: string;
  status: "correct" | "wrong";
  wrongInput?: string;
  updatedAt: string;
}

export interface DailyVocabItem {
  id: string;
  phrase: string;
  meaning: string;
  status: "mastered" | "shaky";
  source: "weapon" | "pair" | "777";
  updatedAt: string;
}

export interface SpeakingRecordingTake {
  recordingId: string;
  durationSec: number;
  recordedAt: string; // ISO string
  rating?: "fluent" | "shaky";
}

export interface DailySpeakingItem {
  id: string;
  title: string;
  sentence?: string;
  recordingId?: string;
  durationSec?: number;
  recordings?: SpeakingRecordingTake[];
  status: "fluent" | "shaky";
  updatedAt: string;
}

export function getSpeakingTakes(item: DailySpeakingItem): SpeakingRecordingTake[] {
  const list: SpeakingRecordingTake[] = [...(item.recordings ?? [])];
  if (
    item.recordingId &&
    !list.some((t) => t.recordingId === item.recordingId)
  ) {
    list.push({
      recordingId: item.recordingId,
      durationSec: item.durationSec ?? 0,
      recordedAt: item.updatedAt,
      rating: item.status,
    });
  }
  return list.sort((a, b) => (a.recordedAt > b.recordedAt ? 1 : -1));
}

export interface DailyWritingItem {
  id: string;
  title: string;
  expression: string;
  sampleSentence?: string;
  status: "mastered" | "shaky";
  note?: string;
  updatedAt: string;
}

export interface DailyStudyLog {
  dateKey: string; // YYYY-MM-DD local
  listening: DailyListeningItem[];
  vocab: DailyVocabItem[];
  speaking: DailySpeakingItem[];
  writing: DailyWritingItem[];
}

export interface StudyResumeState {
  lastWeaponId?: string;
  last777Day?: number;
  last777Scope?: "life" | "academic" | "missed";
}

export function createEmptyDailyLog(dateKey: string): DailyStudyLog {
  return {
    dateKey,
    listening: [],
    vocab: [],
    speaking: [],
    writing: [],
  };
}

export function upsertById<T extends { id: string }>(list: T[], item: T): T[] {
  const rest = list.filter((x) => x.id !== item.id);
  return [item, ...rest].slice(0, 120);
}

export function mergeByIdNewest<T extends { id: string; updatedAt: string }>(
  a: T[] = [],
  b: T[] = []
): T[] {
  const map = new Map<string, T>();
  for (const item of [...a, ...b]) {
    const prev = map.get(item.id);
    if (!prev || item.updatedAt > prev.updatedAt) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values())
    .sort((x, y) => (y.updatedAt > x.updatedAt ? 1 : -1))
    .slice(0, 120);
}

function mergeSpeakingTakes(
  a: SpeakingRecordingTake[] = [],
  b: SpeakingRecordingTake[] = []
): SpeakingRecordingTake[] {
  const map = new Map<string, SpeakingRecordingTake>();
  for (const take of [...a, ...b]) {
    const prev = map.get(take.recordingId);
    if (!prev || take.recordedAt >= prev.recordedAt) {
      map.set(take.recordingId, {
        ...prev,
        ...take,
        rating: take.rating ?? prev?.rating,
      });
    }
  }
  return Array.from(map.values()).sort((x, y) =>
    x.recordedAt > y.recordedAt ? 1 : -1
  );
}

export function mergeSpeakingItems(
  a: DailySpeakingItem[] = [],
  b: DailySpeakingItem[] = []
): DailySpeakingItem[] {
  const map = new Map<string, DailySpeakingItem>();
  for (const item of [...a, ...b]) {
    const prev = map.get(item.id);
    if (!prev) {
      map.set(item.id, {
        ...item,
        recordings: getSpeakingTakes(item),
      });
    } else {
      const newer = item.updatedAt >= prev.updatedAt ? item : prev;
      const older = item.updatedAt >= prev.updatedAt ? prev : item;
      const mergedTakes = mergeSpeakingTakes(
        getSpeakingTakes(older),
        getSpeakingTakes(newer)
      );
      const latestTake = mergedTakes[mergedTakes.length - 1];
      map.set(item.id, {
        ...newer,
        sentence: newer.sentence || older.sentence,
        recordings: mergedTakes,
        recordingId: latestTake?.recordingId ?? newer.recordingId,
        durationSec: latestTake?.durationSec ?? newer.durationSec,
      });
    }
  }
  return Array.from(map.values())
    .sort((x, y) => (y.updatedAt > x.updatedAt ? 1 : -1))
    .slice(0, 120);
}

export function mergeDailyLogs(
  local: Record<string, DailyStudyLog> = {},
  remote: Record<string, DailyStudyLog> = {}
): Record<string, DailyStudyLog> {
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  const out: Record<string, DailyStudyLog> = {};
  for (const k of keys) {
    const l = local[k] ?? createEmptyDailyLog(k);
    const r = remote[k] ?? createEmptyDailyLog(k);
    out[k] = {
      dateKey: k,
      listening: mergeByIdNewest(l.listening, r.listening),
      vocab: mergeByIdNewest(l.vocab, r.vocab),
      speaking: mergeSpeakingItems(l.speaking, r.speaking),
      writing: mergeByIdNewest(l.writing, r.writing),
    };
  }
  return out;
}

function isoToLocalDateKey(iso: string | undefined, fallback: string): string {
  if (!iso) return fallback;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return fallback;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface LegacyBackfillInput {
  explicitLogs: Record<string, DailyStudyLog>;
  todayKey: string;
  wins: Array<{ title: string; category: string; dateKey: string; createdAt: string }>;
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
  spelling777Memory: { masteredIds: string[]; missedIds: string[] };
  writingHistory: Array<{
    essayId: string;
    essayTitle: string;
    taskType: "Task 1" | "Task 2";
    text: string;
    wordCount: number;
    updatedAt: string;
  }>;
  speakingMemory: Record<
    string,
    { note: string; practiceCount: number; lastPracticedAt?: string }
  >;
  listeningMemory: { masteredIds: string[]; missedIds: string[] };
  masteredPairIds: string[];
  reviewPairIds: string[];
  customPairs: ParaphrasePair[];
}

const WEAPON_BY_ID = new Map(MASTERY_WEAPONS.map((w) => [w.id, w]));
const WORD_777_BY_ID = new Map(LISTENING_777_WORDS.map((w) => [w.id, w]));
const SPOT_BY_ID = new Map(LISTENING_SPOT_ITEMS.map((s) => [s.id, s]));
const TOPIC_BY_ID = new Map(SPEAKING_TOPICS.map((t) => [t.id, t]));
const BUILTIN_PAIRS = PARAPHRASE_ROUNDS.flatMap((r) => r.pairs);

/**
 * Reconstructs daily check-in items for progress recorded before `dailyLogs` existed
 * (or synced from older sessions), while letting explicit `dailyLogs` entries always win.
 */
export function buildEffectiveDailyLogs(
  input: LegacyBackfillInput
): Record<string, DailyStudyLog> {
  const { explicitLogs, todayKey } = input;
  if (!todayKey) return explicitLogs;
  const fallbackDate = todayKey;

  // Collect all IDs already explicitly recorded on any date so we never duplicate across days
  const seenListening = new Set<string>();
  const seenVocab = new Set<string>();
  const seenSpeaking = new Set<string>();
  const seenWriting = new Set<string>();

  for (const log of Object.values(explicitLogs)) {
    for (const x of log.listening) seenListening.add(x.id);
    for (const x of log.vocab) seenVocab.add(x.id);
    for (const x of log.speaking) seenSpeaking.add(x.id);
    for (const x of log.writing) seenWriting.add(x.id);
  }

  const backfilled: Record<string, DailyStudyLog> = {};
  const ensureDay = (dateKey: string): DailyStudyLog => {
    const key = dateKey || fallbackDate;
    if (!backfilled[key]) backfilled[key] = createEmptyDailyLog(key);
    return backfilled[key];
  };

  // 1. Backfill mastered / practiced Mastery Weapons (听力 + 单词 + 口语 + 作文表达)
  const weaponIdsToCheck = new Set<string>([
    ...input.masteredWeaponIds,
    ...Object.keys(input.weaponMemory),
  ]);
  for (const weaponId of weaponIdsToCheck) {
    const w = WEAPON_BY_ID.get(weaponId);
    if (!w) continue;
    const mem = input.weaponMemory[weaponId];
    const isMastered = input.masteredWeaponIds.includes(weaponId);
    if (!isMastered && (!mem || (mem.completedShellIds.length === 0 && !mem.customSentence))) {
      continue;
    }

    const matchedWin = input.wins.find(
      (win) =>
        win.title.includes(w.phrase) || win.title.includes(`第 ${w.num} 招`)
    );
    const updatedAt = mem?.lastMasteredAt ?? matchedWin?.createdAt ?? `${fallbackDate}T12:00:00.000Z`;
    const dateKey = mem?.lastMasteredAt
      ? isoToLocalDateKey(mem.lastMasteredAt, fallbackDate)
      : matchedWin?.dateKey || fallbackDate;
    const dayLog = ensureDay(dateKey);

    if (isMastered) {
      const lId = `weapon-l-${w.id}`;
      if (!seenListening.has(lId)) {
        dayLog.listening.push({
          id: lId,
          kind: "weapon",
          label: w.phrase,
          detail: `${w.listeningDrill.partTag} · 替换 ${w.listeningDrill.paraphraseExamEn}`,
          status: "correct",
          updatedAt,
        });
      }

      const vId = `weapon-${w.id}`;
      if (!seenVocab.has(vId)) {
        dayLog.vocab.push({
          id: vId,
          phrase: w.phrase,
          meaning: w.meaningZh,
          status: "mastered",
          source: "weapon",
          updatedAt,
        });
      }

      const spId = `weapon-sp-${w.id}`;
      if (!seenSpeaking.has(spId)) {
        const defaultEnding = w.speakingRescue.swapEndings[0]?.en ?? "";
        const sentence = `${w.speakingRescue.beats[0].en} ${w.speakingRescue.beats[1].en} ${defaultEnding}`.trim();
        dayLog.speaking.push({
          id: spId,
          title: `#${w.num} ${w.phrase}（${w.speakingRescue.partTag}）`,
          sentence,
          status: "fluent",
          updatedAt,
        });
      }
    }

    // Writing shells completed (or primary shell when mastered)
    const shellIds =
      mem?.completedShellIds && mem.completedShellIds.length > 0
        ? mem.completedShellIds
        : isMastered && w.writingShells[0]
          ? [w.writingShells[0].id]
          : [];
    for (const shId of shellIds) {
      const sh = w.writingShells.find((s) => s.id === shId);
      if (!sh) continue;
      const wItemId = `shell-${w.id}-${sh.id}`;
      if (!seenWriting.has(wItemId)) {
        dayLog.writing.push({
          id: wItemId,
          title: sh.topicTag,
          expression: w.phrase,
          sampleSentence: `${sh.beforeBlank} ${sh.targetFill} ${sh.afterBlank}`,
          status: "mastered",
          updatedAt,
        });
      }
    }

    if (mem?.customSentence) {
      const customId = `essay-weapon-${w.id}`;
      if (!seenWriting.has(customId)) {
        dayLog.writing.push({
          id: customId,
          title: `一招吃透 #${w.num} · 自造专属句`,
          expression: w.phrase,
          sampleSentence: mem.customSentence,
          status: "mastered",
          updatedAt,
        });
      }
    }
  }

  // 2. Backfill 777 Listening Spelling words (mastered & missed)
  const latest777Win = input.wins.find((w) => w.title.includes("777"));
  const default777Date = latest777Win?.dateKey || fallbackDate;
  const default777At = latest777Win?.createdAt || `${default777Date}T12:00:00.000Z`;

  for (const wordId of input.spelling777Memory.masteredIds) {
    const word = WORD_777_BY_ID.get(wordId);
    if (!word) continue;
    const dayWin = input.wins.find(
      (w) => w.title.includes("777") && w.title.includes(`Day ${word.day}`)
    );
    const dk = dayWin?.dateKey || default777Date;
    const ts = dayWin?.createdAt || default777At;
    const dayLog = ensureDay(dk);

    const lId = `777-${word.id}`;
    if (!seenListening.has(lId)) {
      dayLog.listening.push({
        id: lId,
        kind: "777",
        label: word.word,
        detail: `Day ${word.day} · ${word.meaning}`,
        status: "correct",
        updatedAt: ts,
      });
    }
    const vId = `777v-${word.id}`;
    if (!seenVocab.has(vId)) {
      dayLog.vocab.push({
        id: vId,
        phrase: word.word,
        meaning: word.meaning,
        status: "mastered",
        source: "777",
        updatedAt: ts,
      });
    }
  }

  for (const wordId of input.spelling777Memory.missedIds) {
    const word = WORD_777_BY_ID.get(wordId);
    if (!word) continue;
    const dayLog = ensureDay(default777Date);
    const lId = `777-${word.id}`;
    if (!seenListening.has(lId)) {
      dayLog.listening.push({
        id: lId,
        kind: "777",
        label: word.word,
        detail: `Day ${word.day} · ${word.meaning}`,
        status: "wrong",
        updatedAt: default777At,
      });
    }
    const vId = `777v-${word.id}`;
    if (!seenVocab.has(vId)) {
      dayLog.vocab.push({
        id: vId,
        phrase: word.word,
        meaning: word.meaning,
        status: "shaky",
        source: "777",
        updatedAt: default777At,
      });
    }
  }

  // 3. Backfill Writing History entries (exact timestamps!)
  for (const entry of input.writingHistory) {
    const wId = `essay-${entry.essayId}`;
    if (seenWriting.has(wId)) continue;
    const dk = isoToLocalDateKey(entry.updatedAt, fallbackDate);
    ensureDay(dk).writing.push({
      id: wId,
      title: `${entry.taskType} · ${entry.essayTitle}`,
      expression: `完成写作段落（${entry.wordCount} 词）`,
      sampleSentence: entry.text.slice(0, 140),
      status: "mastered",
      updatedAt: entry.updatedAt,
    });
  }

  // 4. Backfill Speaking Sandbox practiced topics (exact timestamps!)
  for (const [topicId, rec] of Object.entries(input.speakingMemory)) {
    if (!rec || rec.practiceCount <= 0) continue;
    const spId = `sandbox-sp-${topicId}`;
    if (seenSpeaking.has(spId)) continue;
    const topic = TOPIC_BY_ID.get(topicId);
    if (!topic) continue;
    const dk = isoToLocalDateKey(rec.lastPracticedAt, fallbackDate);
    ensureDay(dk).speaking.push({
      id: spId,
      title: `口语话题：${topic.titleZh}`,
      sentence: topic.part2CueCard.prompt,
      status: "fluent",
      updatedAt: rec.lastPracticedAt ?? `${dk}T12:00:00.000Z`,
    });
  }

  // 5. Backfill ListeningLab spot items
  const latestListeningWin = input.wins.find(
    (w) => w.category === "listening" && !w.title.includes("777")
  );
  const spotDate = latestListeningWin?.dateKey || fallbackDate;
  const spotAt = latestListeningWin?.createdAt || `${spotDate}T12:00:00.000Z`;
  for (const id of input.listeningMemory.masteredIds) {
    const lId = `spot-${id}`;
    if (seenListening.has(lId)) continue;
    const spot = SPOT_BY_ID.get(id);
    if (!spot) continue;
    ensureDay(spotDate).listening.push({
      id: lId,
      kind: "paraphrase",
      label: spot.answer,
      detail: `${spot.partTag} · ${spot.scene}（${spot.chineseMeaning}）`,
      status: "correct",
      updatedAt: spotAt,
    });
  }
  for (const id of input.listeningMemory.missedIds) {
    const lId = `spot-${id}`;
    if (seenListening.has(lId)) continue;
    const spot = SPOT_BY_ID.get(id);
    if (!spot) continue;
    ensureDay(spotDate).listening.push({
      id: lId,
      kind: "paraphrase",
      label: spot.answer,
      detail: `${spot.partTag} · ${spot.scene}（${spot.chineseMeaning}）`,
      status: "wrong",
      updatedAt: spotAt,
    });
  }

  // 6. Backfill Paraphrase Pairs (mastered & review)
  const pairMap = new Map<string, ParaphrasePair>(
    [...BUILTIN_PAIRS, ...input.customPairs].map((p) => [p.id, p])
  );
  const latestPairWin = input.wins.find((w) => w.category === "paraphrase");
  const pairDate = latestPairWin?.dateKey || fallbackDate;
  const pairAt = latestPairWin?.createdAt || `${pairDate}T12:00:00.000Z`;

  for (const id of input.masteredPairIds) {
    const pId = `pair-${id}`;
    if (seenVocab.has(pId)) continue;
    const pair = pairMap.get(id);
    if (!pair) continue;
    ensureDay(pairDate).vocab.push({
      id: pId,
      phrase: `${pair.plain} → ${pair.academic}`,
      meaning: pair.zh,
      status: "mastered",
      source: "pair",
      updatedAt: pairAt,
    });
  }
  for (const id of input.reviewPairIds) {
    const pId = `pair-${id}`;
    if (seenVocab.has(pId)) continue;
    const pair = pairMap.get(id);
    if (!pair) continue;
    ensureDay(pairDate).vocab.push({
      id: pId,
      phrase: `${pair.plain} → ${pair.academic}`,
      meaning: pair.zh,
      status: "shaky",
      source: "pair",
      updatedAt: pairAt,
    });
  }

  // Merge: explicit logs ALWAYS win over backfilled items
  return mergeDailyLogs(backfilled, explicitLogs);
}

export function formatZhDateLabel(dateKey: string, todayKey: string): string {
  if (!dateKey) return "今日";
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return dateKey;
  const dateObj = new Date(y, m - 1, d);
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const wd = weekdays[dateObj.getDay()];
  const base = `${y}年${m}月${d}日 (${wd})`;
  if (dateKey === todayKey) return `${base} · 今天`;
  return base;
}

export function buildWechatCheckinText(log: DailyStudyLog, streakDays: number): string {
  const lines: string[] = [];
  lines.push(`【雅思每日打卡单】${log.dateKey}${streakDays > 0 ? ` · 连续第 ${streakDays} 天` : ""}`);
  lines.push("");

  const lOk = log.listening.filter((x) => x.status === "correct");
  const lErr = log.listening.filter((x) => x.status === "wrong");
  lines.push(`一、听力（共 ${log.listening.length} 项：对 ${lOk.length} / 错 ${lErr.length}）`);
  if (lOk.length > 0) {
    lines.push(`- 已听对/拼对：${lOk.slice(0, 12).map((x) => x.label).join("、")}${lOk.length > 12 ? ` 等 ${lOk.length} 项` : ""}`);
  }
  if (lErr.length > 0) {
    lines.push(
      `- 错题/拼错待巩固：${lErr
        .map((x) => (x.wrongInput ? `${x.label}（错写成 ${x.wrongInput}）` : x.label))
        .join("、")}`
    );
  }
  if (log.listening.length === 0) lines.push("- 今日暂未打卡听力");
  lines.push("");

  const vOk = log.vocab.filter((x) => x.status === "mastered");
  const vWeak = log.vocab.filter((x) => x.status === "shaky");
  lines.push(`二、单词与核心表达（共 ${log.vocab.length} 项：熟练 ${vOk.length} / 不熟练 ${vWeak.length}）`);
  if (vOk.length > 0) {
    lines.push(`- 已掌握：${vOk.slice(0, 12).map((x) => `${x.phrase}（${x.meaning}）`).join("；")}`);
  }
  if (vWeak.length > 0) {
    lines.push(`- 还不熟练：${vWeak.map((x) => `${x.phrase}（${x.meaning}）`).join("；")}`);
  }
  if (log.vocab.length === 0) lines.push("- 今日暂未打卡单词");
  lines.push("");

  const sOk = log.speaking.filter((x) => x.status === "fluent");
  const sWeak = log.speaking.filter((x) => x.status === "shaky");
  const formatSpeakTakeSummary = (x: DailySpeakingItem) => {
    const takes = getSpeakingTakes(x);
    if (takes.length === 0) return x.title;
    const totalSec = takes.reduce((sum, t) => sum + (t.durationSec || 0), 0);
    return `${x.title}（已录 ${takes.length} 条共 ${totalSec}s 自检）`;
  };
  lines.push(`三、口语语音自检（共 ${log.speaking.length} 项：顺畅 ${sOk.length} / 卡壳 ${sWeak.length}）`);
  if (sOk.length > 0) {
    lines.push(`- 开口顺畅：${sOk.map(formatSpeakTakeSummary).join("；")}`);
  }
  if (sWeak.length > 0) {
    lines.push(`- 卡壳不熟练：${sWeak.map(formatSpeakTakeSummary).join("；")}`);
  }
  if (log.speaking.length === 0) lines.push("- 今日暂未打卡口语");
  lines.push("");

  const wOk = log.writing.filter((x) => x.status === "mastered");
  const wWeak = log.writing.filter((x) => x.status === "shaky");
  lines.push(`四、作文表达（共 ${log.writing.length} 项：已通 ${wOk.length} / 不熟练 ${wWeak.length}）`);
  if (wOk.length > 0) {
    lines.push(
      `- 已掌握表达：${wOk
        .slice(0, 10)
        .map((x) => `${x.expression}（${x.title}）`)
        .join("；")}`
    );
  }
  if (wWeak.length > 0) {
    lines.push(`- 易错/卡壳表达：${wWeak.map((x) => `${x.expression}（${x.note ?? x.title}）`).join("；")}`);
  }
  if (log.writing.length === 0) lines.push("- 今日暂未打卡作文表达");

  return lines.join("\n");
}
