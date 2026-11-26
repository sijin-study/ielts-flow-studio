"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  PARAPHRASE_ROUNDS,
  DISTRACTOR_TRAP_ITEMS,
  SPEAKING_TOPICS,
  SENTENCE_LEGO_ITEMS,
  type ParaphrasePair,
  type SkillCategory,
} from "@/data/ielts-content";
import type { ListeningMemory } from "@/lib/use-flow-store";
import type { VaultTab } from "./TrophyDialog";
import { speakEnglish, stopSpeaking, audioEngine } from "@/lib/sound";
import {
  Volume2,
  Square,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  RotateCcw,
  BookMarked,
  Dices,
  Coffee,
  CalendarClock,
} from "lucide-react";

interface DailyFlowRunProps {
  flowRunCount: number;
  onIncrementFlowRun: () => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  customPairs: ParaphrasePair[];
  masteredPairIds: string[];
  reviewPairIds: string[];
  onMarkPairsSeen: (ids: string[]) => void;
  onToggleMastered: (id: string, forceMastered?: boolean) => void;
  onMarkPairForReview: (id: string) => void;
  listeningMemory: ListeningMemory;
  onRecordListeningAttempt: (itemId: string, isCorrect: boolean) => void;
  onRecordSpeakingPractice: (topicId: string) => void;
  onOpenVault: (tab: VaultTab) => void;
  onOpenSchedule: () => void;
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 17;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

type StepIndex = 0 | 1 | 2 | 3 | 4 | 5; // 0..4 = 5 cards, 5 = celebration

export function DailyFlowRun({
  flowRunCount,
  onIncrementFlowRun,
  onAddWin,
  customPairs,
  masteredPairIds,
  reviewPairIds,
  onMarkPairsSeen,
  onToggleMastered,
  onMarkPairForReview,
  listeningMemory,
  onRecordListeningAttempt,
  onRecordSpeakingPractice,
  onOpenVault,
  onOpenSchedule,
}: DailyFlowRunProps) {
  // Freeze a local runSeed per run so marking words mastered mid-run never shifts current cards!
  const [localRunOffset, setLocalRunOffset] = useState(0);
  const runSeed = flowRunCount + localRunOffset;

  const [step, setStep] = useState<StepIndex>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [slowAudio, setSlowAudio] = useState(false);

  // Step 0 (Warmup 2-choice word)
  const [step0Hint, setStep0Hint] = useState(false);
  const [step0Pick, setStep0Pick] = useState<string | null>(null);

  // Step 1 (Sentence Lego chunk builder)
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [legoSolved, setLegoSolved] = useState(false);
  const [legoWrong, setLegoWrong] = useState(false);

  // Step 2 (Listening Gossip Trap)
  const [trapPick, setTrapPick] = useState<number | null>(null);
  const [showTrapSub, setShowTrapSub] = useState(false);

  // Step 3 (5s Micro-Speak)
  const [spokeDone, setSpokeDone] = useState(false);

  // Step 4 (90s Spaced Recall of Step 0 word!)
  const [recallPick, setRecallPick] = useState<string | null>(null);

  // Step 5 (Done screen rest message)
  const [restMode, setRestMode] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const allPairs = useMemo(
    () => [...customPairs, ...PARAPHRASE_ROUNDS.flatMap((r) => r.pairs)],
    [customPairs]
  );

  // Lock the 4 content pieces for this runSeed
  const runBundle = useMemo(() => {
    // 1. Word for Step 0 & Step 4: prioritize review -> unmastered -> all
    const reviewPool = allPairs.filter((p) => reviewPairIds.includes(p.id));
    const unmasteredPool = allPairs.filter((p) => !masteredPairIds.includes(p.id));
    const wordSource =
      reviewPool.length > 0
        ? reviewPool
        : unmasteredPool.length > 0
        ? unmasteredPool
        : allPairs;
    const word = wordSource[runSeed % wordSource.length] ?? allPairs[0];

    const distractorPool = seededShuffle(
      allPairs.filter((p) => p.id !== word.id),
      runSeed * 29 + 3
    );
    const step0Options = seededShuffle([word, distractorPool[0]], runSeed * 11 + 5);
    const recallOptions = seededShuffle(
      [word, distractorPool[1], distractorPool[2]],
      runSeed * 43 + 7
    );

    // 2. Sentence Lego for Step 1
    const lego = SENTENCE_LEGO_ITEMS[runSeed % SENTENCE_LEGO_ITEMS.length];
    const shuffledChunkOrder = seededShuffle(
      lego.chunks.map((text, origIdx) => ({ text, origIdx })),
      runSeed * 19 + 13
    );
    // Guarantee it isn't already in exact solved order
    if (
      shuffledChunkOrder.every((item, i) => item.origIdx === i) &&
      shuffledChunkOrder.length >= 2
    ) {
      [shuffledChunkOrder[0], shuffledChunkOrder[1]] = [
        shuffledChunkOrder[1],
        shuffledChunkOrder[0],
      ];
    }

    // 3. Listening Trap for Step 2 (prefer unmastered)
    const unmasteredTraps = DISTRACTOR_TRAP_ITEMS.filter(
      (t) => !listeningMemory.masteredIds.includes(t.id)
    );
    const trapPool = unmasteredTraps.length > 0 ? unmasteredTraps : DISTRACTOR_TRAP_ITEMS;
    const trap = trapPool[runSeed % trapPool.length];

    // 4. Micro-Speak Topic for Step 3
    const speaking = SPEAKING_TOPICS[runSeed % SPEAKING_TOPICS.length];
    const featuredChunk =
      speaking.levelComparison.naturalChunks[
        runSeed % speaking.levelComparison.naturalChunks.length
      ];

    return {
      word,
      step0Options,
      recallOptions,
      lego,
      shuffledChunkOrder,
      trap,
      speaking,
      featuredChunk,
    };
    // Intentionally keyed only on runSeed + allPairs length so mid-run mastery clicks don't swap cards!
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runSeed, allPairs.length]);

  const playAudio = (text: string, customRate?: number) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    speakEnglish(text, {
      rate: customRate ?? (slowAudio ? 0.82 : 0.94),
      lang: "en-GB",
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const resetForNextRun = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setLocalRunOffset((o) => o + 1);
    setStep(0);
    setStep0Hint(false);
    setStep0Pick(null);
    setPlacedIndices([]);
    setLegoSolved(false);
    setLegoWrong(false);
    setTrapPick(null);
    setShowTrapSub(false);
    setSpokeDone(false);
    setRecallPick(null);
    setRestMode(false);
  };

  /* --- Step 0 Handler --- */
  const handleStep0Pick = (pair: ParaphrasePair) => {
    if (step0Pick !== null) return;
    setStep0Pick(pair.id);
    onMarkPairsSeen([runBundle.word.id]);
    if (pair.id === runBundle.word.id) {
      audioEngine.playSuccessChime();
    } else {
      onMarkPairForReview(runBundle.word.id);
    }
    playAudio(runBundle.word.academic, 0.92);
  };

  /* --- Step 1 Sentence Lego Handlers --- */
  const handleTapAvailableChunk = (shuffledPos: number) => {
    if (legoSolved || placedIndices.includes(shuffledPos)) return;
    const next = [...placedIndices, shuffledPos];
    setPlacedIndices(next);
    setLegoWrong(false);

    if (next.length === runBundle.lego.chunks.length) {
      const assembled = next.map((pos) => runBundle.shuffledChunkOrder[pos].text).join(" ");
      const target = runBundle.lego.chunks.join(" ");
      if (assembled === target) {
        setLegoSolved(true);
        audioEngine.playSuccessChime();
        playAudio(target, 0.92);
      } else {
        setLegoWrong(true);
      }
    }
  };

  const handleRemovePlacedChunk = (posInPlaced: number) => {
    if (legoSolved) return;
    setPlacedIndices((prev) => prev.filter((_, i) => i !== posInPlaced));
    setLegoWrong(false);
  };

  const handleAutoSolveLego = () => {
    const solvedOrder = runBundle.lego.chunks.map((_, targetOrigIdx) =>
      runBundle.shuffledChunkOrder.findIndex((c) => c.origIdx === targetOrigIdx)
    );
    setPlacedIndices(solvedOrder);
    setLegoWrong(false);
    setLegoSolved(true);
    audioEngine.playSuccessChime();
    playAudio(runBundle.lego.chunks.join(" "), 0.92);
  };

  /* --- Step 2 Trap Handler --- */
  const handlePickTrap = (optIdx: number) => {
    if (trapPick !== null) return;
    setTrapPick(optIdx);
    const ok = runBundle.trap.options[optIdx].isCorrect;
    onRecordListeningAttempt(runBundle.trap.id, ok);
    if (ok) audioEngine.playSuccessChime();
  };

  /* --- Step 4 Recall Handler --- */
  const handlePickRecall = (pair: ParaphrasePair) => {
    if (recallPick !== null) return;
    setRecallPick(pair.id);
    if (pair.id === runBundle.word.id) {
      audioEngine.playSuccessChime();
      const sentence = runBundle.word.quizBefore
        ? `${runBundle.word.quizBefore} ${runBundle.word.academic} ${runBundle.word.quizAfter ?? ""}`
        : runBundle.word.academic;
      playAudio(sentence, 0.94);
    } else {
      onMarkPairForReview(runBundle.word.id);
    }
  };

  const handleFinishRun = () => {
    stopSpeaking();
    setIsSpeaking(false);
    onIncrementFlowRun();
    onAddWin("通关 1 局 2 分钟心流局", "ritual", runBundle.word.academic);
    setStep(5);
  };

  const wordIsMastered = masteredPairIds.includes(runBundle.word.id);

  return (
    <div className="mx-auto max-w-xl space-y-4">
      {/* Ultra-minimal top progress strip */}
      {step < 5 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">
              今日 2 分钟心流局 · 第 {step + 1} / 5 步
            </span>
            <button
              type="button"
              onClick={resetForNextRun}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-700 transition"
              title="换一套全新题目"
            >
              <Dices className="h-3.5 w-3.5" />
              换一局
            </button>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i < step
                    ? "bg-teal-600"
                    : i === step
                    ? "bg-teal-500/80"
                    : "bg-stone-200"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* ==================== STEP 0: 10s Warmup (2-choice relatable word) ==================== */}
      {step === 0 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-50">
                第 1 步 · 10 秒热身
              </Badge>
              <button
                type="button"
                onClick={() => setStep0Hint((h) => !h)}
                className="inline-flex items-center gap-1 text-xs text-amber-700 hover:underline"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {step0Hint ? "收起提示" : "给点提示"}
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900">
                想用地道英文表达「
                <span className="text-teal-700">{runBundle.word.zh}</span>
                」，你会选哪一个？
              </p>
              <p className="text-xs text-slate-500">
                平时的大白话是：{runBundle.word.plain}
              </p>
            </div>

            {step0Hint && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
                💡 {runBundle.word.memoryHook ?? runBundle.word.usageTip}
              </div>
            )}

            <div className="grid gap-2.5">
              {runBundle.step0Options.map((opt) => {
                const picked = step0Pick !== null;
                const isCorrect = opt.id === runBundle.word.id;
                const isSelected = step0Pick === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={picked}
                    onClick={() => handleStep0Pick(opt)}
                    className={`w-full min-h-[58px] rounded-2xl border px-4 py-3 text-left transition-all ${
                      !picked
                        ? "border-stone-200 bg-stone-50/50 hover:border-teal-500 hover:bg-teal-50/30 active:scale-[0.99]"
                        : isCorrect
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : isSelected
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-stone-50/40 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold">{opt.academic}</span>
                      {picked && isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                    {picked && (
                      <div className="mt-0.5 text-xs opacity-80">{opt.zh}</div>
                    )}
                  </button>
                );
              })}
            </div>

            {step0Pick !== null && (
              <div className="space-y-3 rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4">
                <div className="text-xs sm:text-sm leading-relaxed text-amber-950">
                  <strong>
                    {step0Pick === runBundle.word.id ? "秒对！" : "哈哈差点！看这个画面就忘不掉："}
                  </strong>{" "}
                  {runBundle.word.memoryHook ?? runBundle.word.usageTip}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => playAudio(runBundle.word.academic, 0.9)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    再听一遍
                  </button>
                  <Button
                    onClick={() => {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setStep(1);
                    }}
                    className="bg-slate-900 text-white hover:bg-slate-800"
                  >
                    下一张（拼积木）
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STEP 1: Tap-to-Build Sentence Lego (Zero Typing!) ==================== */}
      {step === 1 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-50">
                第 2 步 · 拼句积木（不用打字）
              </Badge>
              <span className="text-xs text-slate-400">{runBundle.lego.tag}</span>
            </div>

            <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900">
              “{runBundle.lego.zhMeaning}”
            </p>

            {/* Sentence Assembly Tray */}
            <div
              className={`min-h-[82px] rounded-2xl border-2 border-dashed p-3 flex flex-wrap items-center gap-2 transition ${
                legoSolved
                  ? "border-teal-400 bg-teal-50/50"
                  : legoWrong
                  ? "border-amber-400 bg-amber-50/50"
                  : "border-stone-200 bg-stone-50/60"
              }`}
            >
              {placedIndices.length === 0 ? (
                <span className="text-xs text-slate-400 px-1">
                  点下面词块，按顺序拼出这句 7.5 英文…
                </span>
              ) : (
                placedIndices.map((shuffledPos, idxInPlaced) => {
                  const chunk = runBundle.shuffledChunkOrder[shuffledPos];
                  return (
                    <button
                      key={`${shuffledPos}-${idxInPlaced}`}
                      type="button"
                      disabled={legoSolved}
                      onClick={() => handleRemovePlacedChunk(idxInPlaced)}
                      className={`rounded-xl border px-3 py-2 text-sm font-semibold shadow-2xs transition ${
                        legoSolved
                          ? "border-teal-300 bg-white text-teal-900"
                          : "border-indigo-300 bg-white text-slate-900 hover:border-rose-300"
                      }`}
                    >
                      {chunk.text}
                    </button>
                  );
                })
              )}
            </div>

            {/* Available Shuffled Chunks */}
            <div className="flex flex-wrap gap-2">
              {runBundle.shuffledChunkOrder.map((chunk, shuffledPos) => {
                const used = placedIndices.includes(shuffledPos);
                return (
                  <button
                    key={chunk.origIdx}
                    type="button"
                    disabled={used || legoSolved}
                    onClick={() => handleTapAvailableChunk(shuffledPos)}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
                      used
                        ? "border-dashed border-stone-200 bg-stone-100/70 text-transparent select-none"
                        : "border-stone-200 bg-white text-slate-800 shadow-2xs hover:border-indigo-400 hover:bg-indigo-50/40 active:scale-[0.98]"
                    }`}
                  >
                    {chunk.text}
                  </button>
                );
              })}
            </div>

            {legoWrong && !legoSolved && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <span>顺序差一点点，点上面词块退回重排，或者直接看答案：</span>
                <div className="flex gap-1.5">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setPlacedIndices([]);
                      setLegoWrong(false);
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    重拼
                  </Button>
                  <Button
                    size="xs"
                    onClick={handleAutoSolveLego}
                    className="bg-amber-600 text-white hover:bg-amber-500"
                  >
                    帮我排好
                  </Button>
                </div>
              </div>
            )}

            {legoSolved && (
              <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
                <div className="text-xs sm:text-sm text-teal-950 leading-relaxed">
                  <strong>✨ 拼得太顺了！</strong> {runBundle.lego.whyGreat}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => playAudio(runBundle.lego.chunks.join(" "), 0.92)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    听整句发音
                  </button>
                  <Button
                    onClick={() => {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setStep(2);
                    }}
                    className="bg-slate-900 text-white hover:bg-slate-800"
                  >
                    下一张（听八卦）
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STEP 2: 8s Listening Gossip Trap ==================== */}
      {step === 2 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                第 3 步 · 8 秒听反转（{runBundle.trap.tag}）
              </Badge>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSlowAudio((s) => !s)}
                  className={`rounded-md border px-2 py-0.5 transition ${
                    slowAudio
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-stone-200 text-slate-500"
                  }`}
                >
                  {slowAudio ? "慢速中" : "慢一点"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowTrapSub((s) => !s)}
                  className="text-slate-500 hover:text-slate-900"
                >
                  {showTrapSub ? "藏字幕" : "偷看字幕"}
                </button>
              </div>
            </div>

            <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900">
              {runBundle.trap.question}
            </p>

            <Button
              size="lg"
              onClick={() => playAudio(runBundle.trap.audioText)}
              className="w-full bg-amber-600 text-white hover:bg-amber-500 h-12 rounded-2xl text-sm font-semibold"
            >
              {isSpeaking ? (
                <>
                  <Square className="h-4 w-4" />
                  停止播放
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  播放 8 秒对话（留意说话人改口）
                </>
              )}
            </Button>

            {(showTrapSub || trapPick !== null) && (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs sm:text-sm leading-relaxed text-slate-700">
                {runBundle.trap.audioText}
              </div>
            )}

            <div className="space-y-2">
              {runBundle.trap.options.map((opt, i) => {
                const revealed = trapPick !== null;
                const isSelected = trapPick === i;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={revealed}
                    onClick={() => handlePickTrap(i)}
                    className={`w-full min-h-[48px] rounded-xl border px-4 py-2.5 text-left transition ${
                      !revealed
                        ? "border-stone-200 bg-white hover:border-amber-400"
                        : opt.isCorrect
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : isSelected
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-stone-50/50 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{opt.label}</span>
                      {revealed && opt.isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                      )}
                    </div>
                    {revealed && <p className="mt-0.5 text-xs opacity-80">{opt.note}</p>}
                  </button>
                );
              })}
            </div>

            {trapPick !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-3.5">
                <span className="text-xs text-slate-700 flex-1">
                  🎯 {runBundle.trap.trapAnalysis}
                </span>
                <Button
                  onClick={() => {
                    stopSpeaking();
                    setIsSpeaking(false);
                    setStep(3);
                  }}
                  className="bg-slate-900 text-white hover:bg-slate-800 shrink-0"
                >
                  下一张（轻开口）
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STEP 3: 5s Micro-Speak Punchline ==================== */}
      {step === 3 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-50">
                第 4 步 · 5 秒轻开口（只念 1 句）
              </Badge>
              <span className="text-xs text-slate-400">{runBundle.speaking.category}</span>
            </div>

            <p className="text-sm text-slate-600">
              不用背长篇大论，今天只带走这 1 个老外真正在用的神级词块：
            </p>

            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg sm:text-xl font-bold text-slate-900">
                    {runBundle.featuredChunk.chunk}
                  </div>
                  <div className="text-xs text-rose-800 font-medium mt-0.5">
                    {runBundle.featuredChunk.zh}
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => playAudio(runBundle.featuredChunk.chunk, 0.9)}
                  className="bg-rose-600 text-white hover:bg-rose-500 shrink-0"
                >
                  <Volume2 className="h-4 w-4" />
                  听一遍
                </Button>
              </div>

              <div className="border-t border-rose-200/60 pt-2.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-medium text-slate-500">
                    放进真实回答里长这样：
                  </span>
                  <button
                    type="button"
                    onClick={() => playAudio(runBundle.speaking.levelComparison.upgraded75, 0.92)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-700 hover:underline"
                  >
                    <Volume2 className="h-3 w-3" />
                    听整句
                  </button>
                </div>
                {runBundle.speaking.levelComparison.upgraded75}
              </div>
            </div>

            <Button
              size="lg"
              onClick={() => {
                setSpokeDone(true);
                onRecordSpeakingPractice(runBundle.speaking.id);
                audioEngine.playSuccessChime();
                setTimeout(() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setStep(4);
                }, 320);
              }}
              className="w-full h-12 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold"
            >
              <CheckCircle2 className="h-4 w-4" />
              {spokeDone ? "太棒了！" : "我跟着小声念（或默念）了一遍 → 最后 1 步"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ==================== STEP 4: 90s Spaced Recall Flashback ==================== */}
      {step === 4 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-teal-700 text-white hover:bg-teal-700">
                第 5 步 · 闪电回头杀（验证记住了没！）
              </Badge>
            </div>

            <p className="text-xs text-slate-500">
              还记得 1 分钟前第 1 步学的那个词吗？把它填进句子里：
            </p>

            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-sm sm:text-base leading-relaxed text-slate-900">
              {runBundle.word.quizBefore ? (
                <>
                  <span>{runBundle.word.quizBefore} </span>
                  <span className="inline-block rounded-lg border border-teal-300 bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-900">
                    {recallPick === runBundle.word.id
                      ? runBundle.word.academic
                      : `[ ${runBundle.word.zh} ]`}
                  </span>
                  <span> {runBundle.word.quizAfter}</span>
                </>
              ) : (
                <>
                  用来表达「<strong>{runBundle.word.zh}</strong>」的雅思高分词是？
                </>
              )}
            </div>

            <div className="grid gap-2">
              {runBundle.recallOptions.map((opt) => {
                const picked = recallPick !== null;
                const isRight = opt.id === runBundle.word.id;
                const isSelected = recallPick === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={picked}
                    onClick={() => handlePickRecall(opt)}
                    className={`w-full min-h-[50px] rounded-xl border px-4 py-2.5 text-left transition ${
                      !picked
                        ? "border-stone-200 bg-white hover:border-teal-500"
                        : isRight
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : isSelected
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-stone-50/40 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{opt.academic}</span>
                      {picked && isRight && (
                        <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {recallPick !== null && (
              <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
                <div className="text-xs sm:text-sm text-teal-950">
                  {recallPick === runBundle.word.id ? (
                    <strong>🎉 真的记住了！间隔 1 分钟还能秒选出来，大脑已经建好神经连接了。</strong>
                  ) : (
                    <span>
                      <strong>没关系，已自动放进「待复习」：</strong>{" "}
                      {runBundle.word.memoryHook ?? runBundle.word.usageTip}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Button
                    size="xs"
                    variant={wordIsMastered ? "default" : "outline"}
                    onClick={() => onToggleMastered(runBundle.word.id)}
                    className={
                      wordIsMastered ? "bg-teal-700 text-white" : "bg-white"
                    }
                  >
                    {wordIsMastered ? "已标为拿捏 ✓" : "这个词我拿捏了"}
                  </Button>
                  <Button
                    onClick={handleFinishRun}
                    className="bg-teal-700 text-white hover:bg-teal-600"
                  >
                    收下今日战利品
                    <Sparkles className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STEP 5: Warm Celebration ==================== */}
      {step === 5 && (
        <Card className="border-teal-200 bg-white shadow-xs">
          <CardContent className="space-y-5 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Sparkles className="h-6 w-6 text-amber-500" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                搞定！今天这 2 分钟你已经赢了
              </h2>
              <p className="text-xs text-slate-500">
                刚刚顺手装进口袋并自动存进「记忆本」的 3 样战利品（点一下就能重听）：
              </p>
            </div>

            <div className="space-y-2 text-left">
              <button
                type="button"
                onClick={() => playAudio(runBundle.word.academic, 0.92)}
                className="w-full flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 hover:border-teal-400 transition"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {runBundle.word.academic}
                  </div>
                  <div className="text-[11px] text-slate-500">{runBundle.word.zh}</div>
                </div>
                <Volume2 className="h-4 w-4 text-teal-700 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => playAudio(runBundle.lego.chunks.join(" "), 0.92)}
                className="w-full flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 hover:border-indigo-400 transition"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-900">
                    {runBundle.lego.chunks.join(" ")}
                  </div>
                  <div className="text-[11px] text-slate-500">{runBundle.lego.zhMeaning}</div>
                </div>
                <Volume2 className="h-4 w-4 text-indigo-700 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => playAudio(runBundle.featuredChunk.chunk, 0.9)}
                className="w-full flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 hover:border-rose-400 transition"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-900">
                    {runBundle.featuredChunk.chunk}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {runBundle.featuredChunk.zh}
                  </div>
                </div>
                <Volume2 className="h-4 w-4 text-rose-600 shrink-0" />
              </button>
            </div>

            {restMode ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
                <Coffee className="mx-auto mb-1.5 h-5 w-5 text-amber-600" />
                今天完全够了！去喝口水、关掉页面好好休息。每天只玩 2 分钟不断档，比咬牙硬撑两小时强十倍。
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
                <Button
                  onClick={resetForNextRun}
                  className="bg-teal-700 text-white hover:bg-teal-600"
                >
                  <Dices className="h-4 w-4" />
                  手感正好，再来 2 分钟
                </Button>
                <Button variant="outline" onClick={() => onOpenVault("words")}>
                  <BookMarked className="h-4 w-4" />
                  去记忆本回看
                </Button>
                <Button variant="ghost" onClick={() => setRestMode(true)}>
                  今天够了，收工
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Subtle footer shortcut to schedule without crowding the screen */}
      <div className="flex items-center justify-center pt-1">
        <button
          type="button"
          onClick={onOpenSchedule}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-700 transition"
        >
          <CalendarClock className="h-3.5 w-3.5" />
          查看我的每日四段复习时间表
        </button>
      </div>
    </div>
  );
}
