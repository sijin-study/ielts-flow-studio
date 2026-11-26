"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  EBBINGHAUS_INTERVALS_DAYS,
  formatShortDateZh,
  getIntervalForStage,
  getStageLabel,
  resolveReviewItems,
  type EbbinghausRecord,
  type ResolvedReviewItem,
} from "@/lib/ebbinghaus";
import type { WeaponMemoryRecord } from "@/lib/use-flow-store";
import type { SkillCategory } from "@/data/ielts-content";
import { speakEnglish, stopSpeaking } from "@/lib/sound";
import {
  Brain,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Volume2,
  Turtle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Flame,
  Eye,
  Headphones,
  Award,
  Clock,
} from "lucide-react";

interface EbbinghausReviewProps {
  ebbinghausMap: Record<string, EbbinghausRecord>;
  todayKey: string;
  weaponMemory: Record<string, WeaponMemoryRecord>;
  onCompleteReview: (
    record: EbbinghausRecord,
    outcome: "easy" | "hard" | "forgot",
    meta?: { title: string; meaning: string; wrongInput?: string }
  ) => EbbinghausRecord;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  onJumpToMastery: () => void;
  onJumpTo777: () => void;
}

type ScheduleTab = "due" | "calendar" | "hard777" | "all";

function normalizeSpell(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/['’`]/g, "'")
    .replace(/\s+/g, " ");
}

function buildMask(word: string, revealEdges: boolean): string {
  return word
    .split(" ")
    .map((tok) => {
      if (tok.length <= 2) return revealEdges ? tok : "_ ".repeat(tok.length).trim();
      return tok
        .split("")
        .map((ch, idx) => {
          if (ch === "-" || ch === "'") return ch;
          if (revealEdges && (idx === 0 || idx === tok.length - 1)) return ch;
          return "_";
        })
        .join(" ");
    })
    .join("   ");
}

export function EbbinghausReview({
  ebbinghausMap,
  todayKey,
  weaponMemory,
  onCompleteReview,
  onAddWin,
  onJumpToMastery,
  onJumpTo777,
}: EbbinghausReviewProps) {
  const [scheduleTab, setScheduleTab] = useState<ScheduleTab>("due");

  // Active review session state
  const [sessionQueue, setSessionQueue] = useState<ResolvedReviewItem[] | null>(null);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [sessionDoneCount, setSessionDoneCount] = useState(0);
  const [sessionFinished, setSessionFinished] = useState(false);

  // Per-card state
  const [weaponRevealed, setWeaponRevealed] = useState(false);
  const [spellInput, setSpellInput] = useState("");
  const [edgeHint, setEdgeHint] = useState(false);
  const [spellStatus, setSpellStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [lastWrongTyped, setLastWrongTyped] = useState("");
  const [resultFeedback, setResultFeedback] = useState<string | null>(null);

  const spellInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const allItems = useMemo(
    () => resolveReviewItems(ebbinghausMap, todayKey, weaponMemory),
    [ebbinghausMap, todayKey, weaponMemory]
  );

  const dueItems = useMemo(
    () => allItems.filter((item) => item.daysUntilDue <= 0),
    [allItems]
  );
  const tomorrowItems = useMemo(
    () => allItems.filter((item) => item.daysUntilDue === 1),
    [allItems]
  );
  const hard777Items = useMemo(
    () =>
      allItems.filter(
        (item) => item.record.kind === "spelling777" && item.record.wrongCount > 0
      ),
    [allItems]
  );
  const longTermCount = useMemo(
    () => allItems.filter((item) => item.record.stage >= 5).length,
    [allItems]
  );

  // Group all items by exact nextReviewDate for the calendar view ("特定时间该做什么")
  const calendarGroups = useMemo(() => {
    const groups = new Map<string, ResolvedReviewItem[]>();
    for (const item of allItems) {
      const key = item.daysUntilDue <= 0 ? todayKey : item.record.nextReviewDate;
      const list = groups.get(key) ?? [];
      list.push(item);
      groups.set(key, list);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => (a > b ? 1 : -1));
  }, [allItems, todayKey]);

  // Stage distribution for the 6-step Ebbinghaus curve bar
  const stageCounts = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0];
    for (const item of allItems) {
      const idx = Math.min(Math.max(item.record.stage, 0), 5);
      counts[idx] += 1;
    }
    return counts;
  }, [allItems]);

  const resetCardState = useCallback(() => {
    setWeaponRevealed(false);
    setSpellInput("");
    setEdgeHint(false);
    setSpellStatus("idle");
    setLastWrongTyped("");
    setResultFeedback(null);
  }, []);

  const startSession = useCallback(
    (items: ResolvedReviewItem[]) => {
      if (items.length === 0) return;
      const batch = items.slice(0, 15);
      setSessionQueue(batch);
      setSessionIdx(0);
      setSessionDoneCount(0);
      setSessionFinished(false);
      resetCardState();
      if (batch[0]?.record.kind === "spelling777") {
        speakEnglish(batch[0].audioText, { lang: "en-GB", rate: 0.92 });
        setTimeout(() => spellInputRef.current?.focus(), 60);
      }
    },
    [resetCardState]
  );

  const activeItem = sessionQueue ? sessionQueue[sessionIdx] : undefined;

  const advanceSession = useCallback(() => {
    if (!sessionQueue) return;
    stopSpeaking();
    if (sessionIdx + 1 >= sessionQueue.length) {
      setSessionFinished(true);
      onAddWin(
        `完成遗忘曲线复习 ${sessionQueue.length} 项`,
        "paraphrase",
        "按艾宾浩斯节点巩固"
      );
      return;
    }
    const nextIdx = sessionIdx + 1;
    setSessionIdx(nextIdx);
    resetCardState();
    const nextItem = sessionQueue[nextIdx];
    if (nextItem?.record.kind === "spelling777") {
      speakEnglish(nextItem.audioText, { lang: "en-GB", rate: 0.92 });
      setTimeout(() => spellInputRef.current?.focus(), 60);
    }
  }, [sessionQueue, sessionIdx, resetCardState, onAddWin]);

  const handleWeaponOutcome = (outcome: "easy" | "hard" | "forgot") => {
    if (!activeItem) return;
    const nextRec = onCompleteReview(activeItem.record, outcome, {
      title: activeItem.title,
      meaning: activeItem.meaning,
    });
    setSessionDoneCount((c) => c + 1);
    const nextLabel = formatShortDateZh(nextRec.nextReviewDate, todayKey);
    setResultFeedback(
      outcome === "easy"
        ? `已巩固！进入「${getStageLabel(nextRec.stage)}」，下次复习：${nextLabel}`
        : outcome === "hard"
          ? `已安排明天再来熟悉一遍（${nextLabel}）`
          : `已重置到第 1 天节点，明天重点再复习一次`
    );
    setTimeout(() => {
      advanceSession();
    }, 650);
  };

  const handleCheckSpellingReview = () => {
    if (!activeItem) return;
    if (spellStatus === "correct") {
      advanceSession();
      return;
    }
    const trimmed = spellInput.trim();
    if (!trimmed) {
      speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.92 });
      spellInputRef.current?.focus();
      return;
    }
    const norm = normalizeSpell(trimmed);
    const ok =
      norm === normalizeSpell(activeItem.title) ||
      (activeItem.altSpelling
        ? norm === normalizeSpell(activeItem.altSpelling)
        : false);

    if (ok) {
      setSpellStatus("correct");
      const outcome = lastWrongTyped ? "hard" : "easy";
      const nextRec = onCompleteReview(activeItem.record, outcome, {
        title: activeItem.title,
        meaning: activeItem.meaning,
      });
      setSessionDoneCount((c) => c + 1);
      setResultFeedback(
        outcome === "easy"
          ? `一字不差！下次复习：${formatShortDateZh(nextRec.nextReviewDate, todayKey)}（${getStageLabel(nextRec.stage)}）`
          : `这次拼对了！因为刚才错了一遍，安排明天再巩固一次`
      );
    } else {
      setSpellStatus("wrong");
      setLastWrongTyped(trimmed);
      onCompleteReview(activeItem.record, "forgot", {
        title: activeItem.title,
        meaning: activeItem.meaning,
        wrongInput: trimmed,
      });
    }
  };

  // ==================== ACTIVE REVIEW SESSION VIEW ====================
  if (sessionQueue) {
    if (sessionFinished) {
      return (
        <div className="mx-auto max-w-xl">
          <Card className="border-teal-300 bg-white shadow-xs">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Award className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-extrabold text-slate-900">
                  本轮遗忘曲线复习已完成！
                </h2>
                <p className="text-xs text-slate-500">
                  共巩固 {sessionDoneCount} 项，下一次复习时间已按 1 / 2 / 4 / 7 / 15 / 30 天节点自动排好。
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <Button
                  onClick={() => setSessionQueue(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white"
                >
                  返回复习计划表
                </Button>
                {dueItems.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => startSession(dueItems)}
                  >
                    继续复习剩余到期项 ({dueItems.length})
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activeItem) {
      const isSpelling = activeItem.record.kind === "spelling777";
      const nextEasyInterval = getIntervalForStage(activeItem.record.stage);

      return (
        <div className="mx-auto max-w-xl space-y-3.5">
          {/* Progress Header */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                {sessionIdx + 1} / {sessionQueue.length}
              </span>
              <span className="text-xs font-medium text-slate-600">
                {getStageLabel(activeItem.record.stage)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setSessionQueue(null);
              }}
              className="text-xs font-medium text-slate-500 hover:text-slate-900"
            >
              退出复习
            </button>
          </div>

          <Card className="border-stone-200 bg-white shadow-xs">
            <CardContent className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Badge
                    className={
                      isSpelling
                        ? "bg-sky-50 text-sky-800 border border-sky-200"
                        : "bg-teal-50 text-teal-800 border border-teal-200"
                    }
                  >
                    {isSpelling ? "777 听力拼写重温" : "一招吃透回忆卡"}
                  </Badge>
                  {activeItem.record.wrongCount > 0 && (
                    <Badge className="bg-rose-50 text-rose-700 border border-rose-200">
                      曾错 {activeItem.record.wrongCount} 次
                    </Badge>
                  )}
                </div>
                <span className="text-[11px] text-slate-400">
                  {activeItem.subtitle}
                </span>
              </div>

              {isSpelling ? (
                /* ---- 777 HARD SPELLING ACTIVE RECALL CARD ---- */
                <div className="space-y-4">
                  <div className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-5 text-center space-y-3.5">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <Button
                        size="lg"
                        onClick={() =>
                          speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.92 })
                        }
                        className="h-11 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
                      >
                        <Volume2 className="h-4 w-4" />
                        听发音拼写
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() =>
                          speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.72 })
                        }
                        className="h-11 rounded-xl border-stone-300 bg-white text-xs text-slate-700"
                      >
                        <Turtle className="h-4 w-4 text-amber-600" />
                        0.72x 慢速
                      </Button>
                    </div>

                    <p className="text-lg font-bold text-slate-900">
                      {activeItem.meaning}
                    </p>
                    <p className="font-mono text-sm tracking-widest text-slate-500">
                      {spellStatus !== "idle"
                        ? activeItem.title
                        : buildMask(activeItem.title, edgeHint)}
                    </p>

                    {spellStatus === "idle" && (
                      <button
                        type="button"
                        onClick={() => setEdgeHint((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:border-amber-300"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                        {edgeHint ? "已显首尾字母" : "给首尾提示"}
                      </button>
                    )}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheckSpellingReview();
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      ref={spellInputRef}
                      type="text"
                      value={spellInput}
                      onChange={(e) => setSpellInput(e.target.value)}
                      placeholder="听音输入英文拼写（按 Enter 提交）"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      disabled={spellStatus === "correct"}
                      className="h-12 flex-1 rounded-xl border border-stone-300 bg-white px-3.5 font-mono text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                    />
                    <Button
                      type="submit"
                      className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 px-6 text-sm font-semibold text-white"
                    >
                      {spellStatus === "correct" ? (
                        <>
                          下一项
                          <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        "检查拼写"
                      )}
                    </Button>
                  </form>

                  {spellStatus === "correct" && resultFeedback && (
                    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs text-teal-900 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <CheckCircle2 className="h-4 w-4 text-teal-600" />
                        <span>{resultFeedback}</span>
                      </div>
                      {activeItem.extraTip && (
                        <p className="text-slate-600 pt-1">原书贴士：{activeItem.extraTip}</p>
                      )}
                    </div>
                  )}

                  {spellStatus === "wrong" && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 space-y-2.5 text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-rose-900">
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span>
                          差一点！标准拼写是{" "}
                          <span className="font-mono font-bold text-slate-900">
                            {activeItem.title}
                          </span>
                          {activeItem.altSpelling ? `（兼容 ${activeItem.altSpelling}）` : ""}
                        </span>
                      </div>
                      {activeItem.extraTip && (
                        <p className="text-slate-700">原书贴士：{activeItem.extraTip}</p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            setSpellInput("");
                            setSpellStatus("idle");
                            speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.78 });
                            setTimeout(() => spellInputRef.current?.focus(), 40);
                          }}
                          className="bg-slate-900 hover:bg-slate-800 text-white"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          趁热再拼一遍
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={advanceSession}
                        >
                          记住了，下一项
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* ---- MASTERY WEAPON ACTIVE RECALL CARD ---- */
                <div className="space-y-4">
                  <div className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-5 text-center space-y-3">
                    <p className="text-xs font-medium text-slate-500">
                      看到这个中文意思，脑子里能立刻蹦出对应的 7.5 英文招式吗？
                    </p>
                    <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {activeItem.meaning}
                    </p>
                    {activeItem.paraphraseHint && (
                      <p className="text-xs text-slate-500">
                        听力题干线索：{activeItem.paraphraseHint}
                      </p>
                    )}

                    {!weaponRevealed ? (
                      <div className="pt-2">
                        <Button
                          size="lg"
                          onClick={() => {
                            setWeaponRevealed(true);
                            speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.9 });
                          }}
                          className="h-11 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold"
                        >
                          <Eye className="h-4 w-4" />
                          翻转核对 & 听标准发音
                        </Button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2.5 border-t border-stone-200 pt-3.5 text-left">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xl font-extrabold text-teal-900">
                            {activeItem.title}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              speakEnglish(activeItem.audioText, { lang: "en-GB", rate: 0.9 })
                            }
                            className="bg-white"
                          >
                            <Volume2 className="h-3.5 w-3.5 text-teal-700" />
                            再听
                          </Button>
                        </div>
                        {activeItem.extraTip && (
                          <p className="text-xs text-slate-600">{activeItem.extraTip}</p>
                        )}
                        {activeItem.speakingSentence && (
                          <div className="rounded-xl border border-rose-200 bg-white p-2.5 flex items-center justify-between gap-2">
                            <p className="text-xs text-slate-700">
                              <span className="font-semibold text-rose-700">口语救场：</span>
                              {activeItem.speakingSentence}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                speakEnglish(activeItem.speakingSentence!, {
                                  lang: "en-GB",
                                  rate: 0.92,
                                })
                              }
                              className="shrink-0 text-rose-600 hover:text-rose-800"
                              aria-label="播放口语句"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                        {activeItem.customSentence && (
                          <p className="rounded-xl border border-teal-200 bg-teal-50/60 px-3 py-2 text-xs text-teal-900">
                            <span className="font-semibold">你的自造句：</span>
                            {activeItem.customSentence}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {resultFeedback ? (
                    <div className="rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-center text-xs font-semibold text-teal-900">
                      {resultFeedback}
                    </div>
                  ) : (
                    weaponRevealed && (
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleWeaponOutcome("forgot")}
                          className="h-12 flex-col gap-0.5 rounded-xl border-rose-200 bg-rose-50/70 text-rose-800 hover:bg-rose-100 text-xs"
                        >
                          <span className="font-bold">忘了重来</span>
                          <span className="text-[10px] opacity-80">明天再刷</span>
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleWeaponOutcome("hard")}
                          className="h-12 flex-col gap-0.5 rounded-xl border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100 text-xs"
                        >
                          <span className="font-bold">有点模糊</span>
                          <span className="text-[10px] opacity-80">明天再看</span>
                        </Button>
                        <Button
                          onClick={() => handleWeaponOutcome("easy")}
                          className="h-12 flex-col gap-0.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs"
                        >
                          <span className="font-bold">秒想起来 ✓</span>
                          <span className="text-[10px] opacity-85">
                            +{nextEasyInterval}天后复习
                          </span>
                        </Button>
                      </div>
                    )
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }
  }

  // ==================== DASHBOARD & TIMELINE VIEW ====================
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Top Hero Cockpit */}
      <Card className="overflow-hidden border-stone-200 bg-white shadow-xs">
        <div className="bg-slate-900 px-5 py-4 text-white space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-300">
                <Brain className="h-3.5 w-3.5" />
                <span>艾宾浩斯遗忘曲线 · 自动排程复习</span>
              </div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                {dueItems.length > 0
                  ? `今天到期必复习 ${dueItems.length} 项`
                  : allItems.length > 0
                    ? "今日到期复习已清零 ✓"
                    : "学完 1 招或听写错词后，自动进入复习曲线"}
              </h1>
              <p className="text-xs text-slate-300">
                按第 1 / 2 / 4 / 7 / 15 / 30 天自动提醒；听写了多遍才拼对的 777 听力词也会自动锁定在这里反复巩固。
              </p>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "今日到期", val: dueItems.length, color: "text-rose-300" },
              { label: "明日计划", val: tomorrowItems.length, color: "text-amber-300" },
              { label: "多遍听力词", val: hard777Items.length, color: "text-sky-300" },
              { label: "长期记忆", val: longTermCount, color: "text-teal-300" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 px-2 py-2 text-center">
                <div className={`text-lg font-extrabold leading-none ${s.color}`}>
                  {s.val}
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] text-slate-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {dueItems.length > 0 ? (
              <Button
                onClick={() => startSession(dueItems)}
                className="flex-1 sm:flex-none h-10 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm"
              >
                <Flame className="h-4 w-4" />
                开始今日到期复习（{dueItems.length} 项）
              </Button>
            ) : allItems.length > 0 ? (
              <Button
                onClick={() => startSession(allItems)}
                className="flex-1 sm:flex-none h-10 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm"
              >
                <Sparkles className="h-4 w-4" />
                提前巩固已排程内容（{Math.min(allItems.length, 15)} 项）
              </Button>
            ) : (
              <>
                <Button
                  onClick={onJumpToMastery}
                  className="h-9 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
                >
                  去学「一招吃透」
                </Button>
                <Button
                  variant="outline"
                  onClick={onJumpTo777}
                  className="h-9 rounded-xl border-white/25 bg-white/10 text-white hover:bg-white/20 text-xs"
                >
                  去刷「777听写」
                </Button>
              </>
            )}

            {hard777Items.length > 0 && (
              <Button
                variant="outline"
                onClick={() => startSession(hard777Items)}
                className="h-10 rounded-xl border-sky-400/40 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25 text-xs font-semibold"
              >
                <Headphones className="h-3.5 w-3.5" />
                专攻顽固拼写词（{hard777Items.length}）
              </Button>
            )}
          </div>
        </div>

        {/* 6-Node Ebbinghaus Memory Curve Strip */}
        <CardContent className="p-4">
          <div className="text-[11px] font-semibold text-slate-500 mb-2">
            遗忘曲线 6 大巩固节点分布（点完「秒想起来」自动进入下一个更长间隔）：
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {EBBINGHAUS_INTERVALS_DAYS.map((day, idx) => (
              <div
                key={day}
                className={`rounded-xl border px-1.5 py-2 text-center ${
                  stageCounts[idx] > 0
                    ? "border-teal-200 bg-teal-50/70"
                    : "border-stone-200 bg-stone-50/50"
                }`}
              >
                <div className="text-[10px] font-semibold text-slate-500">
                  第{day}天
                </div>
                <div
                  className={`mt-0.5 text-sm font-extrabold ${
                    stageCounts[idx] > 0 ? "text-teal-800" : "text-slate-400"
                  }`}
                >
                  {stageCounts[idx]}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Schedule Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: "due", label: `今日到期 (${dueItems.length})` },
            { id: "calendar", label: `按日期计划表 (${calendarGroups.length}天)` },
            { id: "hard777", label: `多遍才对听力词 (${hard777Items.length})` },
            { id: "all", label: `全部排程 (${allItems.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setScheduleTab(tab.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              scheduleTab === tab.id
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-stone-200 bg-white text-slate-600 hover:border-stone-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ==================== TAB CONTENT: CALENDAR VIEW (BY EXACT DATE) ==================== */}
      {scheduleTab === "calendar" && (
        <div className="space-y-3">
          {calendarGroups.length === 0 ? (
            <Card className="border-stone-200 bg-white">
              <CardContent className="py-8 text-center text-xs text-slate-500">
                还没有排程内容，去「一招吃透」学完 1 招或去「777听写」拼写就会自动生成日期复习表。
              </CardContent>
            </Card>
          ) : (
            calendarGroups.map(([dateKey, items]) => {
              const isTodayGroup = dateKey <= todayKey;
              return (
                <Card key={dateKey} className="border-stone-200 bg-white">
                  <CardContent className="p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
                      <div className="flex items-center gap-2">
                        <CalendarClock
                          className={`h-4 w-4 ${
                            isTodayGroup ? "text-rose-600" : "text-teal-700"
                          }`}
                        />
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          {formatShortDateZh(dateKey, todayKey)}
                          <span className="ml-1.5 font-mono text-[11px] font-normal text-slate-400">
                            {dateKey}
                          </span>
                        </span>
                        <Badge className="bg-stone-100 text-slate-700 text-[10px]">
                          共 {items.length} 项
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        variant={isTodayGroup ? "default" : "outline"}
                        onClick={() => startSession(items)}
                        className={
                          isTodayGroup
                            ? "h-7 bg-teal-700 hover:bg-teal-600 text-white text-xs"
                            : "h-7 text-xs"
                        }
                      >
                        {isTodayGroup ? "立刻复习这组" : "提前熟悉这组"}
                      </Button>
                    </div>

                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {items.map((item) => (
                        <div
                          key={item.record.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-stone-50/60 px-3 py-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                  item.record.kind === "spelling777"
                                    ? "bg-sky-500"
                                    : "bg-teal-600"
                                }`}
                              />
                              <span className="truncate font-semibold text-xs text-slate-900">
                                {item.title}
                              </span>
                            </div>
                            <div className="truncate text-[11px] text-slate-500 pl-3">
                              {item.meaning} · {getStageLabel(item.record.stage)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => startSession([item])}
                            className="shrink-0 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-teal-400 hover:text-teal-700"
                          >
                            复习
                          </button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* ==================== TAB CONTENT: LIST VIEWS (DUE / HARD777 / ALL) ==================== */}
      {scheduleTab !== "calendar" && (
        <Card className="border-stone-200 bg-white">
          <CardContent className="p-4 space-y-2.5">
            {(() => {
              const list =
                scheduleTab === "due"
                  ? dueItems
                  : scheduleTab === "hard777"
                    ? hard777Items
                    : allItems;

              if (list.length === 0) {
                return (
                  <div className="py-8 text-center space-y-2">
                    <CheckCircle2 className="mx-auto h-7 w-7 text-teal-600" />
                    <p className="text-xs font-semibold text-slate-800">
                      {scheduleTab === "due"
                        ? "今天没有待复习的到期项，状态很棒！"
                        : scheduleTab === "hard777"
                          ? "目前还没有听写多遍才对的顽固听力词"
                          : "还没有进入遗忘曲线的复习内容"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {scheduleTab === "due" && tomorrowItems.length > 0
                        ? `明天有 ${tomorrowItems.length} 项待复习，可切换到「按日期计划表」查看具体清单。`
                        : "在「777听写」里只要拼错过的词（哪怕后来拼对了），都会自动收录进顽固词曲线反复巩固。"}
                    </p>
                  </div>
                );
              }

              return list.map((item) => (
                <div
                  key={item.record.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 ${
                    item.daysUntilDue <= 0
                      ? "border-rose-200 bg-rose-50/40"
                      : "border-stone-200 bg-white"
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-sm text-slate-900">
                        {item.title}
                      </span>
                      <Badge
                        className={
                          item.record.kind === "spelling777"
                            ? "bg-sky-50 text-sky-800 border border-sky-200 text-[10px]"
                            : "bg-teal-50 text-teal-800 border border-teal-200 text-[10px]"
                        }
                      >
                        {item.tag}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                        <Clock className="h-3 w-3" />
                        {formatShortDateZh(item.record.nextReviewDate, todayKey)} ·{" "}
                        {getStageLabel(item.record.stage)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 truncate">
                      {item.meaning}
                      {item.record.reason ? ` · ${item.record.reason}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(item.audioText, { lang: "en-GB", rate: 0.92 })
                      }
                      aria-label={`播放 ${item.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <Button
                      size="sm"
                      onClick={() => startSession([item])}
                      className="h-8 bg-slate-900 hover:bg-teal-700 text-white text-xs"
                    >
                      {item.record.kind === "spelling777" ? "听音重拼" : "立刻复习"}
                    </Button>
                  </div>
                </div>
              ));
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
