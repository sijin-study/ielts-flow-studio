"use client";

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LISTENING_777_DAYS,
  LISTENING_777_WORDS,
  type Listening777Word,
} from "@/data/listening-777";
import type { ListeningMemory } from "@/lib/use-flow-store";
import type { SkillCategory } from "@/data/ielts-content";
import { speakEnglish, stopSpeaking } from "@/lib/sound";
import {
  Volume2,
  Turtle,
  Eye,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Search,
  Sparkles,
  BookOpen,
  Headphones,
  ListChecks,
  AlertCircle,
  Trophy,
  ClipboardCheck,
  Brain,
} from "lucide-react";

interface Spelling777ArenaProps {
  memory: ListeningMemory;
  initialDay?: number;
  initialScope?: ScopeFilter;
  onSaveResume?: (day: number, scope: ScopeFilter) => void;
  onRecordAttempt: (
    wordId: string,
    isCorrect: boolean,
    meta?: { word: string; meaning: string; day: number; wrongInput?: string }
  ) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  onJumpToReport?: () => void;
  onJumpToReview?: () => void;
}

type ScopeFilter = "life" | "academic" | "missed";
type ViewMode = "sprint" | "browse";

interface SprintWordResult {
  word: Listening777Word;
  outcome: "first-try" | "retried" | "missed";
}

const SPRINT_SIZE = 5;

function normalizeSpelling(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/['’`]/g, "'")
    .replace(/\s+/g, " ");
}

function checkSpellingMatch(input: string, item: Listening777Word): boolean {
  const norm = normalizeSpelling(input);
  if (!norm) return false;
  if (norm === normalizeSpelling(item.word)) return true;
  if (item.alt && norm === normalizeSpelling(item.alt)) return true;
  return false;
}

function buildMaskedHint(word: string, revealEdges: boolean): string {
  return word
    .split(" ")
    .map((token) => {
      if (token.length <= 2) {
        return revealEdges ? token : "_ ".repeat(token.length).trim();
      }
      const chars = token.split("");
      return chars
        .map((ch, idx) => {
          if (ch === "-" || ch === "'") return ch;
          if (revealEdges && (idx === 0 || idx === chars.length - 1)) return ch;
          return "_";
        })
        .join(" ");
    })
    .join("   ");
}

/**
 * Strictly picks ONLY unfinished words (missed or unmastered) so a completed Day
 * never silently loops already-mastered words.
 */
function pickUnfinishedSprint(
  pool: Listening777Word[],
  masteredSet: Set<string>,
  missedSet: Set<string>,
  excludeIds: Set<string> = new Set()
): Listening777Word[] {
  if (pool.length === 0) return [];
  const missedFresh = pool.filter(
    (w) => missedSet.has(w.id) && !excludeIds.has(w.id)
  );
  const unmasteredFresh = pool.filter(
    (w) => !masteredSet.has(w.id) && !missedSet.has(w.id) && !excludeIds.has(w.id)
  );
  const combined = [...missedFresh, ...unmasteredFresh];
  if (combined.length > 0) {
    return combined.slice(0, Math.min(SPRINT_SIZE, combined.length));
  }
  // If every remaining unfinished word was in the just-finished sprint (e.g. still missed),
  // allow retrying those remaining unfinished words without pulling mastered ones back.
  const remainingUnfinished = pool.filter(
    (w) => missedSet.has(w.id) || !masteredSet.has(w.id)
  );
  return remainingUnfinished.slice(
    0,
    Math.min(SPRINT_SIZE, remainingUnfinished.length)
  );
}

/**
 * Explicit opt-in replay of mastered words ONLY when the user clicks "手动重刷本 Day".
 */
function pickManualReplaySprint(
  pool: Listening777Word[],
  excludeIds: Set<string> = new Set()
): Listening777Word[] {
  if (pool.length === 0) return [];
  const fresh = pool.filter((w) => !excludeIds.has(w.id));
  const source = fresh.length > 0 ? fresh : pool;
  return source.slice(0, Math.min(SPRINT_SIZE, source.length));
}

export function Spelling777Arena({
  memory,
  initialDay,
  initialScope,
  onSaveResume,
  onRecordAttempt,
  onAddWin,
  onJumpToReport,
  onJumpToReview,
}: Spelling777ArenaProps) {
  const [scope, setScope] = useState<ScopeFilter>(initialScope ?? "life");
  const [selectedDay, setSelectedDay] = useState<number>(initialDay ?? 3);
  const [viewMode, setViewMode] = useState<ViewMode>("sprint");
  const [accent, setAccent] = useState<"en-GB" | "en-AU">("en-GB");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const masteredSet = useMemo(
    () => new Set(memory.masteredIds),
    [memory.masteredIds]
  );
  const missedSet = useMemo(
    () => new Set(memory.missedIds),
    [memory.missedIds]
  );

  const scopedDays = useMemo(() => {
    if (scope === "life") return LISTENING_777_DAYS.filter((d) => d.day <= 12);
    if (scope === "academic") return LISTENING_777_DAYS.filter((d) => d.day >= 13);
    return LISTENING_777_DAYS;
  }, [scope]);

  const activePool = useMemo(() => {
    if (scope === "missed") {
      return LISTENING_777_WORDS.filter((w) => missedSet.has(w.id));
    }
    return LISTENING_777_WORDS.filter((w) => w.day === selectedDay);
  }, [scope, selectedDay, missedSet]);

  const remainingUnfinishedInPool = useMemo(() => {
    if (scope === "missed") {
      return activePool.filter((w) => missedSet.has(w.id));
    }
    return activePool.filter((w) => !masteredSet.has(w.id) || missedSet.has(w.id));
  }, [scope, activePool, masteredSet, missedSet]);

  const browseResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activePool;
    return LISTENING_777_WORDS.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        (w.alt && w.alt.toLowerCase().includes(q)) ||
        w.meaning.toLowerCase().includes(q) ||
        (w.subtopic && w.subtopic.toLowerCase().includes(q))
    ).slice(0, 80);
  }, [searchQuery, activePool]);

  const autoSprintQueue = useMemo(
    () => pickUnfinishedSprint(activePool, masteredSet, missedSet),
    [activePool, masteredSet, missedSet]
  );
  const [lockedSprintQueue, setLockedSprintQueue] = useState<
    Listening777Word[] | null
  >(null);
  const [isManualReplay, setIsManualReplay] = useState(false);
  const sprintQueue = lockedSprintQueue ?? autoSprintQueue;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [edgeHintOn, setEdgeHintOn] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const [attemptState, setAttemptState] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );
  const [hadWrongOnCurrentWord, setHadWrongOnCurrentWord] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState("");
  const [sprintFinished, setSprintFinished] = useState(false);
  const [sprintResults, setSprintResults] = useState<SprintWordResult[]>([]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const peekTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
    };
  }, []);

  const currentWord: Listening777Word | undefined = sprintQueue[currentIdx];

  const playWord = useCallback(
    (wordText: string, slow = false) => {
      speakEnglish(wordText, {
        lang: accent,
        rate: slow ? 0.72 : 0.94,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    },
    [accent]
  );

  const resetCardUi = useCallback(() => {
    setUserInput("");
    setEdgeHintOn(false);
    setIsPeeking(false);
    setAttemptState("idle");
    setHadWrongOnCurrentWord(false);
    setLastSubmitted("");
    if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
    setTimeout(() => inputRef.current?.focus(), 40);
  }, []);

  const startFreshSprint = useCallback(
    (
      pool: Listening777Word[],
      excludeIds: Set<string> = new Set(),
      autoPlayFirst = false,
      allowManualReplay = false
    ) => {
      const next = allowManualReplay
        ? pickManualReplaySprint(pool, excludeIds)
        : pickUnfinishedSprint(pool, masteredSet, missedSet, excludeIds);
      setIsManualReplay(allowManualReplay);
      setLockedSprintQueue(next.length > 0 ? next : null);
      setCurrentIdx(0);
      setSprintFinished(false);
      setSprintResults([]);
      resetCardUi();
      if (autoPlayFirst && next[0]) {
        playWord(next[0].word, false);
      }
    },
    [masteredSet, missedSet, resetCardUi, playWord]
  );

  const handleScopeChange = (nextScope: ScopeFilter) => {
    setScope(nextScope);
    if (nextScope === "life") {
      const day = selectedDay <= 12 ? selectedDay : 3;
      setSelectedDay(day);
      onSaveResume?.(day, nextScope);
      startFreshSprint(LISTENING_777_WORDS.filter((w) => w.day === day));
    } else if (nextScope === "academic") {
      const day = selectedDay >= 13 ? selectedDay : 13;
      setSelectedDay(day);
      onSaveResume?.(day, nextScope);
      startFreshSprint(LISTENING_777_WORDS.filter((w) => w.day === day));
    } else {
      onSaveResume?.(selectedDay, nextScope);
      startFreshSprint(LISTENING_777_WORDS.filter((w) => missedSet.has(w.id)));
    }
  };

  const handleDayChange = (day: number, autoPlayFirst = false) => {
    const nextScope: ScopeFilter = day <= 12 ? "life" : "academic";
    setSelectedDay(day);
    setScope(nextScope);
    onSaveResume?.(day, nextScope);
    startFreshSprint(
      LISTENING_777_WORDS.filter((w) => w.day === day),
      new Set(),
      autoPlayFirst,
      false
    );
  };

  const handlePeekTwoSeconds = () => {
    if (peekTimerRef.current) clearTimeout(peekTimerRef.current);
    setIsPeeking(true);
    peekTimerRef.current = setTimeout(() => {
      setIsPeeking(false);
      inputRef.current?.focus();
    }, 2000);
  };

  const recordOutcomeForCurrent = (
    word: Listening777Word,
    outcome: SprintWordResult["outcome"]
  ) => {
    setSprintResults((prev) => {
      const without = prev.filter((r) => r.word.id !== word.id);
      return [...without, { word, outcome }];
    });
  };

  const handleCheckSpelling = () => {
    if (!currentWord) return;
    if (attemptState === "correct") {
      handleNextWord();
      return;
    }
    const trimmed = userInput.trim();
    if (!trimmed) {
      playWord(currentWord.word, false);
      inputRef.current?.focus();
      return;
    }
    // Lock current sprint once user submits first answer so remaining words don't shift mid-round
    if (!lockedSprintQueue) {
      setLockedSprintQueue(sprintQueue);
    }
    const ok = checkSpellingMatch(trimmed, currentWord);
    setLastSubmitted(trimmed);
    const meta = {
      word: currentWord.word,
      meaning: currentWord.meaning,
      day: currentWord.day,
      wrongInput: ok ? undefined : trimmed,
    };
    if (ok) {
      setAttemptState("correct");
      recordOutcomeForCurrent(
        currentWord,
        hadWrongOnCurrentWord ? "retried" : "first-try"
      );
      onRecordAttempt(currentWord.id, true, meta);
    } else {
      setAttemptState("wrong");
      setHadWrongOnCurrentWord(true);
      recordOutcomeForCurrent(currentWord, "missed");
      onRecordAttempt(currentWord.id, false, meta);
    }
  };

  const handleSkipToMissed = () => {
    if (!currentWord) return;
    if (!lockedSprintQueue) {
      setLockedSprintQueue(sprintQueue);
    }
    setHadWrongOnCurrentWord(true);
    recordOutcomeForCurrent(currentWord, "missed");
    onRecordAttempt(currentWord.id, false, {
      word: currentWord.word,
      meaning: currentWord.meaning,
      day: currentWord.day,
      wrongInput: "跳过未拼",
    });
    setLastSubmitted("(跳过)");
    setAttemptState("wrong");
  };

  const handleRetrySameWord = () => {
    setUserInput("");
    setAttemptState("idle");
    setLastSubmitted("");
    if (currentWord) playWord(currentWord.word, true);
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const handleNextWord = () => {
    if (currentIdx + 1 >= sprintQueue.length) {
      setSprintFinished(true);
      const dayMeta = LISTENING_777_DAYS.find((d) => d.day === selectedDay);
      const passedCount = sprintResults.filter(
        (r) => r.outcome === "first-try" || r.outcome === "retried"
      ).length;
      const label =
        scope === "missed"
          ? "777 错词本重拼通关"
          : `777听写 Day ${selectedDay} ${dayMeta?.scene ?? ""} ${sprintQueue.length}词`;
      onAddWin(
        label,
        "listening",
        `拼对 ${passedCount}/${sprintQueue.length} 词`
      );
      return;
    }
    const nextIdx = currentIdx + 1;
    setCurrentIdx(nextIdx);
    resetCardUi();
    const nextItem = sprintQueue[nextIdx];
    if (nextItem) {
      playWord(nextItem.word, false);
    }
  };

  const handlePracticeSingleWord = (word: Listening777Word) => {
    const dayPool = LISTENING_777_WORDS.filter(
      (w) => w.day === word.day && w.id !== word.id
    );
    const extras = pickUnfinishedSprint(dayPool, masteredSet, missedSet).slice(
      0,
      SPRINT_SIZE - 1
    );
    const nextScope: ScopeFilter = word.day <= 12 ? "life" : "academic";
    setSelectedDay(word.day);
    setScope(nextScope);
    onSaveResume?.(word.day, nextScope);
    setIsManualReplay(masteredSet.has(word.id) && extras.length === 0);
    setLockedSprintQueue([word, ...extras]);
    setCurrentIdx(0);
    setSprintFinished(false);
    setSprintResults([]);
    setViewMode("sprint");
    resetCardUi();
    playWord(word.word, false);
  };

  const currentDayMeta = LISTENING_777_DAYS.find((d) => d.day === selectedDay);
  const currentDayWords = useMemo(
    () => LISTENING_777_WORDS.filter((w) => w.day === selectedDay),
    [selectedDay]
  );
  const currentDayMastered = useMemo(
    () =>
      currentDayWords.filter(
        (w) => masteredSet.has(w.id) && !missedSet.has(w.id)
      ).length,
    [currentDayWords, masteredSet, missedSet]
  );
  const currentDayRemaining = Math.max(
    0,
    currentDayWords.length - currentDayMastered
  );
  const currentDayCompleted =
    scope !== "missed" &&
    currentDayWords.length > 0 &&
    currentDayRemaining === 0;
  const currentDayPct =
    currentDayWords.length > 0
      ? Math.round((currentDayMastered / currentDayWords.length) * 100)
      : 0;

  // Next unfinished day across all 21 days so user can advance cleanly without looping
  const nextUnfinishedDay = useMemo(() => {
    const ordered = [
      ...LISTENING_777_DAYS.filter((d) => d.day > selectedDay),
      ...LISTENING_777_DAYS.filter((d) => d.day < selectedDay),
    ];
    return ordered.find((d) =>
      LISTENING_777_WORDS.some(
        (w) => w.day === d.day && (!masteredSet.has(w.id) || missedSet.has(w.id))
      )
    );
  }, [selectedDay, masteredSet, missedSet]);

  const totalWords = LISTENING_777_WORDS.length;
  const totalMastered = memory.masteredIds.length;
  const totalMissed = memory.missedIds.length;

  const firstTryCount = sprintResults.filter(
    (r) => r.outcome === "first-try"
  ).length;
  const retriedCount = sprintResults.filter(
    (r) => r.outcome === "retried"
  ).length;
  const stillMissedCount = sprintResults.filter(
    (r) => r.outcome === "missed"
  ).length;

  return (
    <div className="space-y-4">
      {/* Compact Header Banner */}
      <div className="rounded-2xl border border-stone-200 bg-white px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                777 听力场景拼写关
              </h2>
              <Badge
                variant="secondary"
                className="bg-teal-50 text-teal-800 border border-teal-200/80 text-[11px]"
              >
                全书 21 天 · {totalWords} 词
              </Badge>
            </div>
            <p className="text-xs text-slate-500">
              只抽未学完的新词与错词，听写完当前 Day 自动通关绝不死循环；多遍才拼对的词自动送进「曲线复习」。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-stone-50 border border-stone-200/80 px-2.5 py-1 text-xs">
              <span className="text-slate-500">全书已拿下 </span>
              <span className="font-semibold text-teal-700">{totalMastered}</span>
              <span className="text-slate-400"> / {totalWords}</span>
            </div>
            <div className="inline-flex rounded-xl border border-stone-200 bg-stone-100/70 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("sprint")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium transition ${
                  viewMode === "sprint"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Headphones className="h-3.5 w-3.5" />
                <span>5词听写</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("browse")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium transition ${
                  viewMode === "browse"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>词表检索</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scope Pills + Day Selector */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "life", label: "Part 1/2 生活 (Day 1–12)" },
                { id: "academic", label: "Part 3/4 学术 (Day 13–21)" },
                { id: "missed", label: `错词本重拼 (${totalMissed})` },
              ] as const
            ).map((item) => {
              const active = scope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleScopeChange(item.id)}
                  className={`rounded-xl border px-2.5 py-1 text-xs font-medium transition ${
                    active
                      ? item.id === "missed"
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-slate-900 bg-slate-900 text-white"
                      : "border-stone-200 bg-stone-50 text-slate-600 hover:border-stone-300 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {scope !== "missed" && (
            <div className="flex flex-1 min-w-[210px] items-center gap-2 sm:justify-end">
              <select
                aria-label="选择 777 听力场景天数"
                value={selectedDay}
                onChange={(e) => handleDayChange(Number(e.target.value))}
                className="w-full sm:w-auto max-w-xs rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
              >
                {scopedDays.map((d) => {
                  const dayDone = LISTENING_777_WORDS.filter(
                    (w) =>
                      w.day === d.day &&
                      masteredSet.has(w.id) &&
                      !missedSet.has(w.id)
                  ).length;
                  const allDone = dayDone >= d.count;
                  return (
                    <option key={d.day} value={d.day}>
                      {allDone ? "✓ " : ""}Day {d.day} · {d.scene} ({dayDone}/
                      {d.count}
                      {allDone ? " 已通关" : ""})
                    </option>
                  );
                })}
              </select>
            </div>
          )}
        </div>

        {/* Current Day Progress Strip */}
        {scope !== "missed" && currentDayMeta && (
          <div className="mt-3 rounded-xl border border-stone-200/80 bg-[#faf8f5] px-3 py-2 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">
                  Day {selectedDay} · {currentDayMeta.scene}
                </span>
                {currentDayCompleted ? (
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 text-[10px]">
                    ✓ 本 Day 全部通关
                  </Badge>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    还剩{" "}
                    <strong className="font-mono text-teal-700">
                      {currentDayRemaining}
                    </strong>{" "}
                    词待听写
                  </span>
                )}
                {isManualReplay && (
                  <Badge
                    variant="outline"
                    className="border-amber-300 bg-amber-50 text-amber-800 text-[10px]"
                  >
                    复习重刷模式
                  </Badge>
                )}
              </div>
              <span className="font-mono text-[11px] font-semibold text-teal-800">
                {currentDayMastered} / {currentDayWords.length}（{currentDayPct}%）
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  currentDayCompleted ? "bg-emerald-600" : "bg-teal-600"
                }`}
                style={{ width: `${currentDayPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* ==================== VIEW 1: 5-WORD AUDIO SPELLING SPRINT ==================== */}
      {viewMode === "sprint" && (
        <>
          {sprintQueue.length === 0 ? (
            <Card className="border-emerald-200 bg-white shadow-xs">
              <CardContent className="py-8 px-5 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Trophy className="h-6 w-6" />
                </div>

                {scope === "missed" ? (
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900">
                      错词本已清空，零遗留错词！
                    </h3>
                    <p className="text-xs text-slate-500">
                      之前听写多遍才拼对的难词已自动交给「曲线复习」按遗忘曲线定时抽测。
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-emerald-800">
                      ✓ 100% 听写完成
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 pt-1">
                      Day {selectedDay} · {currentDayMeta?.scene} 全部{" "}
                      {currentDayWords.length} 词已通关！
                    </h3>
                    <p className="text-xs text-slate-500">
                      这一天的新词全部拿下，系统不会再循环重复出题。可以直接进入下一天，或去打卡单查看今日战绩。
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {nextUnfinishedDay ? (
                    <Button
                      onClick={() => handleDayChange(nextUnfinishedDay.day, true)}
                      className="bg-teal-700 hover:bg-teal-800 text-white"
                    >
                      进入下一天：Day {nextUnfinishedDay.day} ·{" "}
                      {nextUnfinishedDay.scene}
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  ) : (
                    <Badge className="bg-emerald-600 text-white px-3 py-1.5 text-xs">
                      🎉 全书 21 天 1,491 词已全部听写通关！
                    </Badge>
                  )}

                  {onJumpToReport && (
                    <Button
                      variant="outline"
                      onClick={onJumpToReport}
                      className="border-stone-300"
                    >
                      <ClipboardCheck className="mr-1.5 h-4 w-4 text-emerald-700" />
                      看今日打卡单
                    </Button>
                  )}

                  {onJumpToReview && (
                    <Button
                      variant="outline"
                      onClick={onJumpToReview}
                      className="border-stone-300"
                    >
                      <Brain className="mr-1.5 h-4 w-4 text-rose-600" />
                      去曲线复习
                    </Button>
                  )}

                  {scope !== "missed" && currentDayWords.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        startFreshSprint(activePool, new Set(), true, true)
                      }
                      className="text-xs text-slate-500 hover:text-slate-800"
                    >
                      <RotateCcw className="mr-1 h-3.5 w-3.5" />
                      手动重刷本 Day 5 词
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : sprintFinished ? (
            <Card className="border-teal-200 bg-white shadow-xs">
              <CardContent className="p-5 sm:p-6 space-y-4">
                {/* Round / Day Completion Banner */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        remainingUnfinishedInPool.length === 0
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-teal-50 text-teal-700"
                      }`}
                    >
                      {remainingUnfinishedInPool.length === 0 ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <Sparkles className="h-5 w-5" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          {remainingUnfinishedInPool.length === 0 &&
                          scope !== "missed" &&
                          !isManualReplay
                            ? `🎉 Day ${selectedDay} 全部 ${currentDayWords.length} 词已通关！`
                            : remainingUnfinishedInPool.length === 0 &&
                                scope === "missed"
                              ? "🎉 错词本本轮已全部清零！"
                              : `✅ 本轮 ${sprintQueue.length} 词听写完成`}
                        </h3>
                        <Badge className="bg-teal-50 text-teal-800 border border-teal-200 text-[11px]">
                          已自动记入今日打卡单
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500">
                        {scope !== "missed" && currentDayMeta
                          ? `Day ${selectedDay} ${currentDayMeta.scene}：已完成 ${currentDayMastered}/${currentDayWords.length} 词` +
                            (currentDayRemaining > 0
                              ? `（本 Day 还剩 ${currentDayRemaining} 个新词）`
                              : "（已全部完成，不再重复循环）")
                          : `错词本当前剩余 ${totalMissed} 词`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3 Clear Result Counters */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 px-3 py-2 text-center">
                    <div className="text-lg font-bold font-mono text-teal-800">
                      {firstTryCount}
                    </div>
                    <div className="text-[11px] text-teal-700">一次拼对 ✓</div>
                  </div>
                  <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 px-3 py-2 text-center">
                    <div className="text-lg font-bold font-mono text-amber-800">
                      {retriedCount}
                    </div>
                    <div className="text-[11px] text-amber-800">
                      重拼通过 · 入曲线
                    </div>
                  </div>
                  <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 px-3 py-2 text-center">
                    <div className="text-lg font-bold font-mono text-rose-700">
                      {stillMissedCount}
                    </div>
                    <div className="text-[11px] text-rose-700">仍在错词本</div>
                  </div>
                </div>

                {/* Word-by-Word Result List */}
                <div className="divide-y divide-stone-100 rounded-xl border border-stone-200/80 bg-stone-50/50">
                  {sprintQueue.map((item) => {
                    const result = sprintResults.find(
                      (r) => r.word.id === item.id
                    );
                    const outcome =
                      result?.outcome ??
                      (missedSet.has(item.id) ? "missed" : "first-try");
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm font-semibold text-slate-900">
                              {item.word}
                            </span>
                            {item.alt && (
                              <span className="text-xs text-slate-400">
                                / {item.alt}
                              </span>
                            )}
                            {outcome === "missed" ? (
                              <Badge className="bg-rose-50 text-rose-700 border border-rose-200 text-[10px]">
                                已入错词本
                              </Badge>
                            ) : outcome === "retried" ? (
                              <Badge className="bg-amber-50 text-amber-800 border border-amber-200 text-[10px]">
                                多遍拼对 · 已入遗忘曲线
                              </Badge>
                            ) : (
                              <Badge className="bg-teal-50 text-teal-700 border border-teal-200 text-[10px]">
                                一次拿下 ✓
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {item.meaning}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => playWord(item.word, false)}
                          className="shrink-0 h-8 w-8 p-0 text-slate-600 hover:text-teal-700"
                          aria-label={`播放 ${item.word}`}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>

                {/* Smart Non-Looping Next Action Bar */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {remainingUnfinishedInPool.length > 0 ? (
                    <Button
                      onClick={() =>
                        startFreshSprint(
                          activePool,
                          new Set(sprintQueue.map((w) => w.id)),
                          true,
                          false
                        )
                      }
                      className="bg-teal-700 hover:bg-teal-800 text-white"
                    >
                      {scope === "missed"
                        ? `继续攻克剩余 ${remainingUnfinishedInPool.length} 个错词`
                        : `继续下一组新词（本 Day 还剩 ${remainingUnfinishedInPool.length} 词）`}
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  ) : nextUnfinishedDay ? (
                    <Button
                      onClick={() => handleDayChange(nextUnfinishedDay.day, true)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white"
                    >
                      本 Day 已完结 → 进 Day {nextUnfinishedDay.day}（
                      {nextUnfinishedDay.scene}）
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  ) : (
                    <Badge className="bg-emerald-600 text-white px-3 py-1.5 text-xs">
                      🎉 全书 21 天全部听写完成！
                    </Badge>
                  )}

                  {onJumpToReport && (
                    <Button
                      variant="outline"
                      onClick={onJumpToReport}
                      className="border-stone-300"
                    >
                      <ClipboardCheck className="mr-1.5 h-4 w-4 text-emerald-700" />
                      今天到这里 · 看打卡单
                    </Button>
                  )}

                  {retriedCount > 0 && onJumpToReview && (
                    <Button
                      variant="outline"
                      onClick={onJumpToReview}
                      className="border-rose-200 text-rose-700 hover:bg-rose-50"
                    >
                      <Brain className="mr-1.5 h-4 w-4" />
                      去曲线复习查看难词
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            currentWord && (
              <Card className="border-stone-200 bg-white shadow-xs">
                <CardContent className="p-4 sm:p-6 space-y-5">
                  {/* Top Progress + Scene Info + Accent Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                        本组第 {currentIdx + 1} / {sprintQueue.length} 词
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        Day {currentWord.day} ·{" "}
                        {
                          LISTENING_777_DAYS.find((d) => d.day === currentWord.day)
                            ?.scene
                        }
                      </span>
                      {currentWord.subtopic && (
                        <Badge
                          variant="secondary"
                          className="bg-stone-100 text-slate-600 text-[11px]"
                        >
                          {currentWord.subtopic}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setAccent((a) => (a === "en-GB" ? "en-AU" : "en-GB"))
                        }
                        className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium text-slate-600 hover:border-stone-300"
                      >
                        口音：{accent === "en-GB" ? "英音 GB" : "澳音 AU"}
                      </button>
                      {remainingUnfinishedInPool.length > sprintQueue.length && (
                        <button
                          type="button"
                          onClick={() =>
                            startFreshSprint(
                              activePool,
                              new Set(sprintQueue.map((w) => w.id)),
                              true,
                              isManualReplay
                            )
                          }
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-500 hover:text-slate-800"
                        >
                          换一组新词
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Step dots (dynamic count so 1-4 remaining words look clean too) */}
                  <div
                    className="grid gap-1.5"
                    style={{
                      gridTemplateColumns: `repeat(${sprintQueue.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {sprintQueue.map((w, i) => (
                      <div
                        key={w.id}
                        className={`h-1.5 rounded-full transition-colors ${
                          i < currentIdx
                            ? "bg-teal-600"
                            : i === currentIdx
                              ? "bg-slate-900"
                              : "bg-stone-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Audio-First Center Stage */}
                  <div className="rounded-2xl border border-stone-200/80 bg-[#faf8f5] p-5 text-center space-y-4">
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <Button
                        size="lg"
                        onClick={() => playWord(currentWord.word, false)}
                        className="h-12 rounded-2xl bg-teal-700 hover:bg-teal-800 px-6 text-sm font-semibold text-white shadow-xs"
                      >
                        <Volume2
                          className={`mr-2 h-5 w-5 ${isSpeaking ? "animate-pulse" : ""}`}
                        />
                        先听发音（可反复点）
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => playWord(currentWord.word, true)}
                        className="h-12 rounded-2xl border-stone-300 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-stone-50"
                      >
                        <Turtle className="mr-1.5 h-4 w-4 text-amber-600" />
                        0.72x 慢速拆音
                      </Button>
                    </div>

                    {/* Chinese Meaning Anchor */}
                    <div className="space-y-1.5">
                      <p className="text-lg sm:text-xl font-bold text-slate-900">
                        {currentWord.meaning}
                      </p>
                      <p className="font-mono text-sm tracking-widest text-slate-500">
                        {isPeeking || attemptState !== "idle"
                          ? currentWord.word
                          : buildMaskedHint(currentWord.word, edgeHintOn)}
                      </p>
                      {isPeeking && attemptState === "idle" && (
                        <p className="text-[11px] font-medium text-amber-700">
                          偷看 2 秒中…记住字母组合，马上隐藏！
                        </p>
                      )}
                    </div>

                    {/* Low-friction Helper Bar */}
                    {attemptState === "idle" && (
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setEdgeHintOn((v) => !v)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition ${
                            edgeHintOn
                              ? "border-amber-300 bg-amber-50 text-amber-800"
                              : "border-stone-200 bg-white text-slate-600 hover:border-stone-300"
                          }`}
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          {edgeHintOn ? "已显示首尾字母" : "给首尾字母提示"}
                        </button>
                        <button
                          type="button"
                          onClick={handlePeekTwoSeconds}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:border-stone-300"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          偷看 2 秒再拼
                        </button>
                        <button
                          type="button"
                          onClick={handleSkipToMissed}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs text-slate-500 hover:text-rose-700"
                        >
                          不会，先看答案记错词
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Spelling Input Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheckSpelling();
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      placeholder="听音输入英文拼写（按 Enter 提交，空按重听）"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      disabled={attemptState === "correct"}
                      className="h-12 flex-1 rounded-xl border border-stone-300 bg-white px-3.5 font-mono text-base tracking-wide text-slate-900 placeholder:font-sans placeholder:text-xs placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:opacity-60"
                    />
                    {attemptState === "correct" ? (
                      <Button
                        type="submit"
                        className="h-12 rounded-xl bg-teal-700 hover:bg-teal-800 px-6 text-sm font-semibold text-white"
                      >
                        {currentIdx + 1 >= sprintQueue.length
                          ? "查看本轮战绩"
                          : "下一词 (Enter)"}
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 px-6 text-sm font-semibold text-white"
                      >
                        检查拼写
                      </Button>
                    )}
                  </form>

                  {/* Feedback Panel */}
                  {attemptState === "correct" && (
                    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-teal-900">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                          <span className="text-sm font-semibold">
                            一字不差！正确拼写：
                            <span className="ml-1.5 font-mono font-bold">
                              {currentWord.word}
                            </span>
                            {currentWord.alt && (
                              <span className="ml-1.5 font-mono text-xs font-normal text-teal-700">
                                （兼容 {currentWord.alt}）
                              </span>
                            )}
                          </span>
                        </div>
                        {hadWrongOnCurrentWord && (
                          <Badge className="bg-amber-100 text-amber-900 border border-amber-200 text-[10px]">
                            多遍才对 · 已排入明天遗忘曲线
                          </Badge>
                        )}
                      </div>
                      {currentWord.tip && (
                        <p className="rounded-lg bg-white/80 px-3 py-2 text-xs leading-relaxed text-slate-700">
                          <span className="font-semibold text-amber-700">
                            777 原书小贴士：
                          </span>
                          {currentWord.tip}
                        </p>
                      )}
                    </div>
                  )}

                  {attemptState === "wrong" && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-rose-900">
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                          <span className="text-sm font-semibold">
                            已自动记入错词本，看准差异马上重拼一次：
                          </span>
                        </div>
                      </div>

                      {/* Character-by-character visual comparison */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg bg-white px-3 py-2 border border-rose-100">
                          <span className="text-[11px] text-slate-400 block mb-0.5">
                            你刚才输入
                          </span>
                          <span className="font-mono text-sm font-medium text-rose-700">
                            {lastSubmitted}
                          </span>
                        </div>
                        <div className="rounded-lg bg-white px-3 py-2 border border-teal-200">
                          <span className="text-[11px] text-slate-400 block mb-0.5">
                            标准答案
                            {currentWord.alt ? `（或 ${currentWord.alt}）` : ""}
                          </span>
                          <span className="font-mono text-sm font-bold tracking-wide">
                            {currentWord.word.split("").map((ch, i) => {
                              const typed = lastSubmitted[i];
                              const matches =
                                typed &&
                                typed.toLowerCase() === ch.toLowerCase();
                              return (
                                <span
                                  key={i}
                                  className={
                                    matches
                                      ? "text-teal-700"
                                      : "text-rose-700 underline decoration-rose-400 decoration-2 underline-offset-4"
                                  }
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </span>
                        </div>
                      </div>

                      {currentWord.tip && (
                        <p className="rounded-lg bg-white/90 px-3 py-2 text-xs leading-relaxed text-slate-700">
                          <span className="font-semibold text-amber-700">
                            777 原书小贴士：
                          </span>
                          {currentWord.tip}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          size="sm"
                          onClick={handleRetrySameWord}
                          className="bg-slate-900 hover:bg-slate-800 text-white"
                        >
                          <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                          再听再拼一遍（拼对自动进遗忘曲线巩固）
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleNextWord}
                          className="border-stone-300 bg-white text-slate-700"
                        >
                          {currentIdx + 1 >= sprintQueue.length
                            ? "结束本轮看成绩"
                            : "先记下，下一词"}
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          )}
        </>
      )}

      {/* ==================== VIEW 2: FULL 21-DAY WORDLIST & SEARCH ==================== */}
      {viewMode === "browse" && (
        <Card className="border-stone-200 bg-white">
          <CardContent className="p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="全书 1,491 词搜索（中/英文，如：押金、deposit、生态）"
                  className="w-full pl-9 pr-3 h-9 rounded-xl border border-stone-200 bg-stone-50/70 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ListChecks className="h-3.5 w-3.5 text-teal-700" />
                <span>
                  {searchQuery.trim()
                    ? `全书匹配 ${browseResults.length} 词`
                    : scope === "missed"
                      ? `错词本共 ${browseResults.length} 词`
                      : `Day ${selectedDay} · ${currentDayMeta?.scene ?? ""}（${browseResults.length} 词）`}
                </span>
              </div>
            </div>

            {browseResults.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
                <AlertCircle className="h-5 w-5 text-slate-400" />
                <span>没有找到匹配的词条，换个中英文关键词试试。</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[520px] overflow-y-auto pr-1">
                {browseResults.map((item) => {
                  const mastered = masteredSet.has(item.id);
                  const missed = missedSet.has(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-3 transition ${
                        missed
                          ? "border-rose-200 bg-rose-50/40"
                          : mastered
                            ? "border-teal-200/80 bg-teal-50/30"
                            : "border-stone-200/80 bg-white hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-sm font-semibold text-slate-900">
                              {item.word}
                            </span>
                            {item.alt && (
                              <span className="font-mono text-[11px] text-slate-400">
                                / {item.alt}
                              </span>
                            )}
                            {mastered && !missed && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-teal-100 px-1.5 py-0.2 text-[10px] font-medium text-teal-800">
                                ✓ 已拿下
                              </span>
                            )}
                            {missed && (
                              <span className="rounded bg-rose-100 px-1.5 py-0.2 text-[10px] font-medium text-rose-700">
                                错词
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {item.meaning}
                          </p>
                          {item.tip && (
                            <p className="text-[11px] text-amber-800/90 mt-1 line-clamp-2">
                              贴士：{item.tip}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => playWord(item.word, false)}
                            aria-label={`播放 ${item.word}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePracticeSingleWord(item)}
                            className="rounded-lg bg-slate-900 px-2 py-1.5 text-[11px] font-medium text-white hover:bg-teal-700"
                          >
                            听写
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
