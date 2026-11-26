"use client";

import { useState, useMemo, useEffect, useSyncExternalStore } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LISTENING_SPOT_ITEMS,
  DISTRACTOR_TRAP_ITEMS,
  PARAPHRASE_ROUNDS,
  type SkillCategory,
  type ParaphrasePair,
} from "@/data/ielts-content";
import { speakEnglish, stopSpeaking, isSpeechSupported, audioEngine } from "@/lib/sound";
import {
  Volume2,
  Square,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Sparkles,
  ShieldAlert,
  Headphones,
  Dices,
  Plus,
  Brain,
  Flame,
  ArrowRight,
  RotateCcw,
  BookMarked,
} from "lucide-react";
import type { VaultTab } from "./TrophyDialog";
import type { ListeningMemory } from "@/lib/use-flow-store";

interface ListeningLabProps {
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  customPairs: ParaphrasePair[];
  onAddCustomPair: (plain: string, academic: string, zh: string, memoryHook?: string) => void;
  masteredPairIds: string[];
  reviewPairIds: string[];
  seenPairIds: string[];
  onMarkPairsSeen: (ids: string[]) => void;
  onToggleMastered: (id: string, forceMastered?: boolean) => void;
  onMarkPairForReview: (id: string) => void;
  listeningMemory: ListeningMemory;
  onRecordListeningAttempt: (itemId: string, isCorrect: boolean) => void;
  onSaveWritingEntry: (
    essayId: string,
    essayTitle: string,
    taskType: "Task 1" | "Task 2",
    text: string
  ) => void;
  onOpenVault: (tab: VaultTab) => void;
}

type SubMode = "paraphrase" | "traps" | "spotter";

export function ListeningLab({
  onAddWin,
  customPairs,
  onAddCustomPair,
  masteredPairIds,
  reviewPairIds,
  seenPairIds,
  onMarkPairsSeen,
  onToggleMastered,
  onMarkPairForReview,
  listeningMemory,
  onRecordListeningAttempt,
  onSaveWritingEntry,
  onOpenVault,
}: ListeningLabProps) {
  const [subMode, setSubMode] = useState<SubMode>("paraphrase");
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-GB");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speechSupported = useSyncExternalStore(
    () => () => {},
    () => isSpeechSupported(),
    () => true
  );

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handlePlayText = (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    speakEnglish(text, {
      rate: speechRate,
      lang: accent,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={subMode === "paraphrase" ? "default" : "outline"}
            onClick={() => {
              stopSpeaking();
              setIsSpeaking(false);
              setSubMode("paraphrase");
            }}
            className={
              subMode === "paraphrase"
                ? "bg-teal-700 text-white hover:bg-teal-600"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <Brain className="h-3.5 w-3.5" />
            玩着记词
          </Button>
          <Button
            size="sm"
            variant={subMode === "traps" ? "default" : "outline"}
            onClick={() => {
              stopSpeaking();
              setIsSpeaking(false);
              setSubMode("traps");
            }}
            className={
              subMode === "traps"
                ? "bg-amber-600 text-white hover:bg-amber-500"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            排雷 ({DISTRACTOR_TRAP_ITEMS.length})
          </Button>
          <Button
            size="sm"
            variant={subMode === "spotter" ? "default" : "outline"}
            onClick={() => {
              stopSpeaking();
              setIsSpeaking(false);
              setSubMode("spotter");
            }}
            className={
              subMode === "spotter"
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <Headphones className="h-3.5 w-3.5" />
            盲听 ({LISTENING_SPOT_ITEMS.length})
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setSpeechRate((r) => (r === 0.85 ? 0.95 : r === 0.95 ? 1.1 : 0.85))
            }
            className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-mono text-slate-700 hover:bg-stone-50"
          >
            {speechRate === 0.85 ? "0.85x" : speechRate === 0.95 ? "1.0x" : "1.15x"}
          </button>
          <button
            type="button"
            onClick={() => setAccent((a) => (a === "en-GB" ? "en-US" : "en-GB"))}
            className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs text-slate-700 hover:bg-stone-50"
          >
            {accent === "en-GB" ? "英音" : "美音"}
          </button>
        </div>
      </div>

      {!speechSupported && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          当前环境暂不支持语音合成，可点“看原句”练习。
        </div>
      )}

      {subMode === "paraphrase" && (
        <WordMemoryArena
          onPlay={handlePlayText}
          onAddWin={onAddWin}
          customPairs={customPairs}
          onAddCustomPair={onAddCustomPair}
          masteredPairIds={masteredPairIds}
          reviewPairIds={reviewPairIds}
          seenPairIds={seenPairIds}
          onMarkPairsSeen={onMarkPairsSeen}
          onToggleMastered={onToggleMastered}
          onMarkPairForReview={onMarkPairForReview}
          onOpenVault={onOpenVault}
        />
      )}
      {subMode === "traps" && (
        <TrapDetectorGame
          isSpeaking={isSpeaking}
          onPlay={handlePlayText}
          onAddWin={onAddWin}
          listeningMemory={listeningMemory}
          onRecordAttempt={onRecordListeningAttempt}
          onOpenVault={onOpenVault}
        />
      )}
      {subMode === "spotter" && (
        <KeywordSpotterGame
          isSpeaking={isSpeaking}
          onPlay={handlePlayText}
          onAddWin={onAddWin}
          listeningMemory={listeningMemory}
          onRecordAttempt={onRecordListeningAttempt}
          onSaveSentence={onSaveWritingEntry}
          onOpenVault={onOpenVault}
        />
      )}
    </div>
  );
}

/* ==================== Deterministic Shuffle Helper ==================== */
function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ==================== 1. 3-Step Word Memory Arena (4 words per bite-sized quest) ==================== */
type ArenaStage = "learn" | "quiz" | "flip" | "done";

interface FlipTile {
  uid: string;
  pairId: string;
  side: "zh" | "en";
  text: string;
  sub?: string;
}

function WordMemoryArena({
  onPlay,
  onAddWin,
  customPairs,
  onAddCustomPair,
  masteredPairIds,
  reviewPairIds,
  seenPairIds,
  onMarkPairsSeen,
  onToggleMastered,
  onMarkPairForReview,
  onOpenVault,
}: {
  onPlay: (text: string) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  customPairs: ParaphrasePair[];
  onAddCustomPair: (plain: string, academic: string, zh: string, memoryHook?: string) => void;
  masteredPairIds: string[];
  reviewPairIds: string[];
  seenPairIds: string[];
  onMarkPairsSeen: (ids: string[]) => void;
  onToggleMastered: (id: string, forceMastered?: boolean) => void;
  onMarkPairForReview: (id: string) => void;
  onOpenVault: (tab: VaultTab) => void;
}) {
  const [chapterIdx, setChapterIdx] = useState<number>(-1); // -1 = 智能推4词 (优先待复习+未掌握)
  const [deckSeed, setDeckSeed] = useState<number>(1);
  const [stage, setStage] = useState<ArenaStage>("learn");

  // Stage 1: Story Flashcards
  const [cardIdx, setCardIdx] = useState(0);

  // Stage 2: Scenario Upgrade Quiz
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [combo, setCombo] = useState(0);

  // Stage 3: 4-Pair Memory Flip / Speed Match
  const [flipMode, setFlipMode] = useState<"memory" | "open">("memory");
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<string[]>([]);
  const [movesCount, setMovesCount] = useState(0);
  const [questLogged, setQuestLogged] = useState(false);

  // Custom 777 word adder
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlain, setNewPlain] = useState("");
  const [newAcademic, setNewAcademic] = useState("");
  const [newZh, setNewZh] = useState("");
  const [newHook, setNewHook] = useState("");

  const allPool = useMemo(() => {
    return [...customPairs, ...PARAPHRASE_ROUNDS.flatMap((r) => r.pairs)];
  }, [customPairs]);

  // Pick 4 words for the current mini-quest (prioritizing review words, then unmastered!)
  const activeDeck = useMemo(() => {
    if (chapterIdx >= 0 && PARAPHRASE_ROUNDS[chapterIdx]) {
      const chPairs = PARAPHRASE_ROUNDS[chapterIdx].pairs;
      return seededShuffle(chPairs, deckSeed).slice(0, 4);
    }
    const reviewWords = allPool.filter((p) => reviewPairIds.includes(p.id));
    if (reviewWords.length >= 4) {
      return seededShuffle(reviewWords, deckSeed).slice(0, 4);
    }
    const unmastered = allPool.filter(
      (p) => !masteredPairIds.includes(p.id) && !reviewPairIds.includes(p.id)
    );
    const combined = [...reviewWords, ...seededShuffle(unmastered, deckSeed)];
    const source = combined.length >= 4 ? combined : allPool;
    return source.slice(0, 4);
  }, [chapterIdx, deckSeed, allPool, masteredPairIds, reviewPairIds]);

  const resetToStage = (nextStage: ArenaStage) => {
    onMarkPairsSeen(activeDeck.map((p) => p.id));
    setStage(nextStage);
    setCardIdx(0);
    setQuizIdx(0);
    setQuizChoice(null);
    setCombo(0);
    setFlippedUids([]);
    setMatchedPairIds([]);
    setWrongPairFlash([]);
    setMovesCount(0);
    setQuestLogged(false);
  };

  const handleNewDeck = (nextChapterIdx: number) => {
    setChapterIdx(nextChapterIdx);
    setDeckSeed((s) => s + 1);
    setStage("learn");
    setCardIdx(0);
    setQuizIdx(0);
    setQuizChoice(null);
    setCombo(0);
    setFlippedUids([]);
    setMatchedPairIds([]);
    setWrongPairFlash([]);
    setMovesCount(0);
    setQuestLogged(false);
  };

  /* --- Stage 2 Quiz Options (3 choices per question) --- */
  const currentQuizPair = activeDeck[quizIdx] ?? activeDeck[0];
  const quizOptions = useMemo(() => {
    if (!currentQuizPair) return [];
    const distractors = seededShuffle(
      allPool.filter((p) => p.id !== currentQuizPair.id),
      deckSeed + quizIdx * 17
    ).slice(0, 2);
    return seededShuffle([currentQuizPair, ...distractors], deckSeed + quizIdx * 31);
  }, [currentQuizPair, allPool, deckSeed, quizIdx]);

  const handlePickQuizOption = (pickedPair: ParaphrasePair) => {
    if (quizChoice !== null) return;
    onMarkPairsSeen([currentQuizPair.id]);
    setQuizChoice(pickedPair.id);
    if (pickedPair.id === currentQuizPair.id) {
      setCombo((c) => c + 1);
      audioEngine.playSuccessChime();
      const fullSentence = currentQuizPair.quizBefore
        ? `${currentQuizPair.quizBefore} ${currentQuizPair.academic} ${currentQuizPair.quizAfter ?? ""}`
        : currentQuizPair.academic;
      onPlay(fullSentence);
    } else {
      setCombo(0);
      onMarkPairForReview(currentQuizPair.id);
    }
  };

  const handleNextQuiz = () => {
    setQuizChoice(null);
    if (quizIdx < activeDeck.length - 1) {
      setQuizIdx((i) => i + 1);
    } else {
      setStage("flip");
    }
  };

  /* --- Stage 3 Flip Tiles (8 cards = 4 pairs) --- */
  const flipTiles = useMemo<FlipTile[]>(() => {
    const raw: FlipTile[] = activeDeck.flatMap((p) => [
      {
        uid: `${p.id}-zh`,
        pairId: p.id,
        side: "zh",
        text: p.zh,
        sub: p.plain,
      },
      {
        uid: `${p.id}-en`,
        pairId: p.id,
        side: "en",
        text: p.academic,
      },
    ]);
    return seededShuffle(raw, deckSeed * 13 + 7);
  }, [activeDeck, deckSeed]);

  const handleClickTile = (tile: FlipTile) => {
    if (matchedPairIds.includes(tile.pairId)) return;
    if (flippedUids.includes(tile.uid)) return;
    if (flippedUids.length >= 2 || wrongPairFlash.length > 0) return;

    if (tile.side === "en") {
      onPlay(tile.text);
    }

    const nextFlipped = [...flippedUids, tile.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMovesCount((m) => m + 1);
      const firstTile = flipTiles.find((t) => t.uid === nextFlipped[0]);
      if (firstTile && firstTile.pairId === tile.pairId && firstTile.side !== tile.side) {
        const nextMatched = [...matchedPairIds, tile.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        audioEngine.playSuccessChime();
        if (nextMatched.length === activeDeck.length) {
          if (!questLogged) {
            setQuestLogged(true);
            onAddWin("通关 4 词记忆小挑战", "paraphrase");
          }
          setTimeout(() => setStage("done"), 450);
        }
      } else {
        setWrongPairFlash(nextFlipped);
        setTimeout(() => {
          setWrongPairFlash([]);
          setFlippedUids([]);
        }, 650);
      }
    }
  };

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlain.trim() || !newAcademic.trim()) return;
    onAddCustomPair(newPlain, newAcademic, newZh, newHook);
    setNewPlain("");
    setNewAcademic("");
    setNewZh("");
    setNewHook("");
    setShowAddForm(false);
  };

  const masteredCount = allPool.filter((p) => masteredPairIds.includes(p.id)).length;
  const currentCard = activeDeck[cardIdx] ?? activeDeck[0];

  return (
    <Card className="border-stone-200 bg-white">
      <CardHeader className="pb-2.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm sm:text-base">
              每局 4 个词 · 先懂故事再闯关
            </CardTitle>
            <Badge className="bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-50 font-mono text-[11px]">
              已拿捏 {masteredCount}/{allPool.length}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="xs"
              variant="outline"
              onClick={() => onOpenVault("words")}
              className="border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100"
            >
              <BookMarked className="h-3 w-3" />
              记忆本 ({seenPairIds.length + customPairs.length})
            </Button>
            <Button
              size="xs"
              variant="outline"
              onClick={() => handleNewDeck(chapterIdx)}
            >
              <Dices className="h-3 w-3" />
              换 4 个词
            </Button>
            <Button
              size="xs"
              variant="outline"
              onClick={() => setShowAddForm((s) => !s)}
            >
              <Plus className="h-3 w-3" />
              存777新词
            </Button>
          </div>
        </div>

        {/* Chapter / Deck Selector */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          <Button
            size="xs"
            variant={chapterIdx === -1 ? "default" : "outline"}
            onClick={() => handleNewDeck(-1)}
            className={chapterIdx === -1 ? "bg-teal-700 text-white shrink-0" : "shrink-0"}
          >
            ✨ 智能盲盒
          </Button>
          {PARAPHRASE_ROUNDS.map((r, i) => (
            <Button
              key={r.id}
              size="xs"
              variant={chapterIdx === i ? "default" : "outline"}
              onClick={() => handleNewDeck(i)}
              className={chapterIdx === i ? "bg-slate-900 text-white shrink-0" : "shrink-0"}
            >
              {i + 1}.{r.title.split("·")[1]?.trim().slice(0, 4) ?? `第${i + 1}章`}
            </Button>
          ))}
        </div>

        {/* 3-Step Progress Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1 text-xs">
          {[
            { id: "learn" as const, label: "1. 看故事记词" },
            { id: "quiz" as const, label: "2. 情景升级战" },
            { id: "flip" as const, label: "3. 翻牌闪电配" },
          ].map((step) => {
            const active = stage === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => resetToStage(step.id)}
                className={`rounded-lg py-1.5 font-medium transition ${
                  active
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {showAddForm && (
          <form
            onSubmit={handleSaveCustom}
            className="grid gap-2 rounded-xl border border-teal-200 bg-teal-50/40 p-3 sm:grid-cols-2"
          >
            <input
              type="text"
              value={newPlain}
              onChange={(e) => setNewPlain(e.target.value)}
              placeholder="大白话 (如 very expensive)"
              className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-base sm:text-xs outline-none"
            />
            <input
              type="text"
              value={newAcademic}
              onChange={(e) => setNewAcademic(e.target.value)}
              placeholder="雅思替换词 (如 prohibitive)"
              className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-base sm:text-xs outline-none"
            />
            <input
              type="text"
              value={newZh}
              onChange={(e) => setNewZh(e.target.value)}
              placeholder="中文意思"
              className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-base sm:text-xs outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newHook}
                onChange={(e) => setNewHook(e.target.value)}
                placeholder="记忆小故事/谐音（选填）"
                className="flex-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-base sm:text-xs outline-none"
              />
              <Button type="submit" size="sm" className="bg-teal-700 text-white shrink-0">
                存入
              </Button>
            </div>
          </form>
        )}

        {/* ==================== STAGE 1: Story Flashcards ==================== */}
        {stage === "learn" && currentCard && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>先把这 4 个词“混个眼熟”，不用死背</span>
              <span className="font-mono font-semibold text-teal-700">
                {cardIdx + 1} / {activeDeck.length}
              </span>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500">
                    平替大白话：<span className="line-through">{currentCard.plain}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                      {currentCard.academic}
                    </span>
                    <span className="text-sm font-medium text-teal-800">
                      {currentCard.zh}
                    </span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onPlay(currentCard.academic)}
                  className="shrink-0 border-teal-200 bg-white text-teal-800 hover:bg-teal-50"
                >
                  <Volume2 className="h-4 w-4" />
                  听发音
                </Button>
              </div>

              {/* Vivid Memory Hook */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-amber-950">
                <span className="font-semibold">💡 秒记画面：</span>
                {currentCard.memoryHook ?? currentCard.usageTip}
              </div>

              {/* Live Example Sentence */}
              {currentCard.quizBefore && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                  <span>
                    {currentCard.quizBefore}{" "}
                    <strong className="text-teal-800 underline decoration-teal-300 underline-offset-4">
                      {currentCard.academic}
                    </strong>{" "}
                    {currentCard.quizAfter}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onPlay(
                        `${currentCard.quizBefore} ${currentCard.academic} ${currentCard.quizAfter ?? ""}`
                      )
                    }
                    className="shrink-0 text-slate-400 hover:text-teal-700"
                    title="听整句"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {activeDeck.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setCardIdx(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === cardIdx ? "w-6 bg-teal-700" : "w-2.5 bg-stone-300"
                    }`}
                    aria-label={`第 ${i + 1} 张卡`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {cardIdx > 0 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setCardIdx((i) => i - 1)}
                  >
                    上一张
                  </Button>
                )}
                {cardIdx < activeDeck.length - 1 ? (
                  <Button
                    size="sm"
                    onClick={() => {
                      onMarkPairsSeen([currentCard.id]);
                      const next = activeDeck[cardIdx + 1];
                      setCardIdx((i) => i + 1);
                      if (next) onPlay(next.academic);
                    }}
                    className="bg-slate-900 text-white"
                  >
                    下一张
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => {
                      onMarkPairsSeen(activeDeck.map((p) => p.id));
                      setStage("quiz");
                      setQuizIdx(0);
                      setQuizChoice(null);
                    }}
                    className="bg-teal-700 text-white hover:bg-teal-600"
                  >
                    眼熟了，去情景升级战！
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== STAGE 2: Scenario Upgrade Quiz ==================== */}
        {stage === "quiz" && currentQuizPair && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">
                把高亮的“大白话”一键升级成雅思高级表达：
              </span>
              <div className="flex items-center gap-2">
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                    <Flame className="h-3 w-3 text-amber-600" />
                    连击 x{combo}
                  </span>
                )}
                <span className="font-mono font-semibold text-teal-700">
                  {quizIdx + 1} / {activeDeck.length}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-sm sm:text-base leading-relaxed text-slate-900">
              {currentQuizPair.quizBefore ? (
                <>
                  <span>{currentQuizPair.quizBefore} </span>
                  <span className="inline-block rounded-lg border border-amber-300 bg-amber-100 px-2 py-0.5 font-medium text-amber-950">
                    {quizChoice === currentQuizPair.id
                      ? currentQuizPair.academic
                      : `[ ${currentQuizPair.plain} · ${currentQuizPair.zh} ]`}
                  </span>
                  <span> {currentQuizPair.quizAfter}</span>
                </>
              ) : (
                <>
                  想表达{" "}
                  <span className="rounded-lg border border-amber-300 bg-amber-100 px-2 py-0.5 font-medium text-amber-950">
                    {currentQuizPair.plain}（{currentQuizPair.zh}）
                  </span>
                  ，考官会怎么换着说？
                </>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {quizOptions.map((opt) => {
                const picked = quizChoice !== null;
                const isRight = opt.id === currentQuizPair.id;
                const isSelected = quizChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={picked}
                    onClick={() => handlePickQuizOption(opt)}
                    className={`min-h-[52px] rounded-xl border px-3.5 py-2.5 text-left transition ${
                      !picked
                        ? "border-stone-200 bg-white hover:border-teal-500 hover:bg-teal-50/30"
                        : isRight
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : isSelected
                        ? "border-rose-400 bg-rose-50 text-rose-900"
                        : "border-stone-200 bg-stone-50 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{opt.academic}</span>
                      {picked && isRight && (
                        <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                      )}
                      {picked && isSelected && !isRight && (
                        <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                      )}
                    </div>
                    {picked && (
                      <div className="mt-0.5 text-[11px] opacity-80">{opt.zh}</div>
                    )}
                  </button>
                );
              })}
            </div>

            {quizChoice !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5">
                <div className="text-xs text-amber-950">
                  <strong>💡 记住了吗：</strong>
                  {currentQuizPair.memoryHook ?? currentQuizPair.usageTip}
                </div>
                <Button
                  size="sm"
                  onClick={handleNextQuiz}
                  className="bg-slate-900 text-white shrink-0"
                >
                  {quizIdx < activeDeck.length - 1 ? "下一题" : "进入终极翻牌配对！"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* ==================== STAGE 3: 4-Pair Memory Flip / Open Speed Match ==================== */}
        {stage === "flip" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-600">
                {flipMode === "memory"
                  ? "记忆翻翻乐：翻出对应的中英文卡片（只有 8 张，超快！）"
                  : "明牌连连看：依次点中意思相同的两张卡片"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipMode((m) => (m === "memory" ? "open" : "memory"));
                    setFlippedUids([]);
                  }}
                  className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] text-slate-600 hover:bg-stone-100"
                >
                  {flipMode === "memory" ? "太难？切明牌" : "切盲翻挑战"}
                </button>
                <span className="font-mono font-semibold text-teal-700">
                  {matchedPairIds.length}/{activeDeck.length} · {movesCount}步
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {flipTiles.map((tile) => {
                const isMatched = matchedPairIds.includes(tile.pairId);
                const isFlipped = flippedUids.includes(tile.uid);
                const isWrong = wrongPairFlash.includes(tile.uid);
                const showFace = flipMode === "open" || isMatched || isFlipped;

                return (
                  <button
                    key={tile.uid}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleClickTile(tile)}
                    className={`min-h-[82px] rounded-xl border p-2.5 text-center flex flex-col items-center justify-center transition-all ${
                      isMatched
                        ? "border-teal-200 bg-teal-50/70 text-teal-800 opacity-50 scale-[0.98]"
                        : isWrong
                        ? "border-rose-400 bg-rose-50 text-rose-800"
                        : isFlipped
                        ? "border-teal-600 bg-teal-50 text-teal-950 ring-2 ring-teal-500/20"
                        : showFace
                        ? "border-stone-200 bg-white text-slate-900 hover:border-teal-400"
                        : "border-stone-300 bg-gradient-to-br from-stone-100 to-stone-200/80 text-stone-500 hover:border-teal-500 hover:from-teal-50 hover:to-stone-100"
                    }`}
                  >
                    {showFace ? (
                      <>
                        <span
                          className={`text-xs sm:text-sm leading-snug ${
                            tile.side === "en" ? "font-bold text-slate-900" : "font-medium text-teal-900"
                          }`}
                        >
                          {tile.text}
                        </span>
                        {tile.sub && (
                          <span className="mt-1 text-[10px] text-slate-500 line-clamp-1">
                            {tile.sub}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-lg font-semibold text-stone-400">?</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== STAGE 4: Celebration & Mastery Check ==================== */}
        {stage === "done" && (
          <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50/50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-teal-950">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span className="font-semibold text-sm sm:text-base">
                  这 4 个词已通关！（翻牌 {movesCount} 步 · +1 今日战利品）
                </span>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {activeDeck.map((p) => {
                const mastered = masteredPairIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => onPlay(p.academic)}
                      className="text-left"
                    >
                      <div className="text-xs font-bold text-slate-900">{p.academic}</div>
                      <div className="text-[11px] text-slate-500">{p.zh}</div>
                    </button>
                    <Button
                      size="xs"
                      variant={mastered ? "default" : "outline"}
                      onClick={() => onToggleMastered(p.id)}
                      className={
                        mastered
                          ? "bg-teal-700 text-white hover:bg-teal-600 shrink-0"
                          : "shrink-0"
                      }
                    >
                      {mastered ? "已拿捏 ✓" : "标为拿捏"}
                    </Button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                size="sm"
                onClick={() => handleNewDeck(chapterIdx)}
                className="bg-teal-700 text-white hover:bg-teal-600"
              >
                <Dices className="h-3.5 w-3.5" />
                再来 4 个新词
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => resetToStage("learn")}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                再刷一遍这组
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ==================== 2. Distractor Trap Detector (IELTS Part 1-4 Filter) ==================== */
const LISTENING_PART_FILTERS: { id: "all" | "Part 1" | "Part 2" | "Part 3" | "Part 4"; label: string }[] = [
  { id: "all", label: "全部题型" },
  { id: "Part 1", label: "Part 1 信息改口" },
  { id: "Part 2", label: "Part 2 地图/活动" },
  { id: "Part 3", label: "Part 3 观点反转" },
  { id: "Part 4", label: "Part 4 学术讲座" },
];

function TrapDetectorGame({
  isSpeaking,
  onPlay,
  onAddWin,
  listeningMemory,
  onRecordAttempt,
  onOpenVault,
}: {
  isSpeaking: boolean;
  onPlay: (text: string) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  listeningMemory: ListeningMemory;
  onRecordAttempt: (itemId: string, isCorrect: boolean) => void;
  onOpenVault: (tab: VaultTab) => void;
}) {
  const [partFilter, setPartFilter] = useState<"all" | "Part 1" | "Part 2" | "Part 3" | "Part 4">("all");
  const filteredTraps = useMemo(
    () =>
      partFilter === "all"
        ? DISTRACTOR_TRAP_ITEMS
        : DISTRACTOR_TRAP_ITEMS.filter((t) => t.partTag === partFilter),
    [partFilter]
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showScript, setShowScript] = useState(false);

  const safeIdx = idx % filteredTraps.length;
  const item = filteredTraps[safeIdx] ?? DISTRACTOR_TRAP_ITEMS[0];
  const isMastered = listeningMemory.masteredIds.includes(item.id);
  const isMissed = listeningMemory.missedIds.includes(item.id);

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const correct = item.options[optIdx].isCorrect;
    onRecordAttempt(item.id, correct);
    if (correct) {
      onAddWin(`识破【${item.partTag} · ${item.tag}】`, "listening");
    }
  };

  const goTo = (nextIdx: number) => {
    stopSpeaking();
    setPicked(null);
    setShowScript(false);
    setIdx(nextIdx);
  };

  const handleRandom = () => {
    if (filteredTraps.length <= 1) return;
    const next = Math.floor(Math.random() * filteredTraps.length);
    goTo(next === safeIdx ? (safeIdx + 1) % filteredTraps.length : next);
  };

  return (
    <Card className="border-stone-200 bg-white">
      <CardHeader className="pb-2 space-y-2">
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {LISTENING_PART_FILTERS.map((pf) => (
            <Button
              key={pf.id}
              size="xs"
              variant={partFilter === pf.id ? "default" : "outline"}
              onClick={() => {
                setPartFilter(pf.id);
                goTo(0);
              }}
              className={
                partFilter === pf.id ? "bg-amber-600 text-white shrink-0" : "shrink-0"
              }
            >
              {pf.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
              {item.partTag} · {item.tag}
            </Badge>
            <span className="text-xs text-slate-500">
              {safeIdx + 1}/{filteredTraps.length}
            </span>
            {isMastered && (
              <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-medium text-teal-800">
                ✓ 已攻克
              </span>
            )}
            {isMissed && (
              <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-medium text-rose-700">
                待复习
              </span>
            )}
          </div>
          <div className="flex gap-1">
            <Button size="xs" variant="ghost" onClick={() => onOpenVault("listening")}>
              <BookMarked className="h-3.5 w-3.5 text-amber-600" />
              错题 ({listeningMemory.missedIds.length})
            </Button>
            <Button size="xs" variant="ghost" onClick={handleRandom}>
              <Dices className="h-3.5 w-3.5" />
              随机
            </Button>
            <Button size="xs" variant="ghost" onClick={() => setShowScript((s) => !s)}>
              {showScript ? "隐藏" : "原句"}
            </Button>
          </div>
        </div>
        <CardTitle className="pt-1 text-base text-slate-900">{item.question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <Button
          onClick={() => onPlay(item.audioText)}
          className="w-full sm:w-auto bg-amber-600 text-white hover:bg-amber-500"
        >
          {isSpeaking ? (
            <>
              <Square className="h-4 w-4" />
              停止
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" />
              播放对话
            </>
          )}
        </Button>

        {(showScript || picked !== null) && (
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm leading-relaxed text-slate-700">
            {item.audioText}
          </div>
        )}

        <div className="space-y-2">
          {item.options.map((opt, i) => {
            const isSelected = picked === i;
            const revealed = picked !== null;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={revealed}
                onClick={() => handlePick(i)}
                className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left transition ${
                  !revealed
                    ? "border-stone-200 bg-white hover:border-amber-400"
                    : opt.isCorrect
                    ? "border-teal-500 bg-teal-50 text-teal-950"
                    : isSelected
                    ? "border-rose-400 bg-rose-50 text-rose-900"
                    : "border-stone-200 bg-stone-50/60 text-slate-500"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm">{opt.label}</span>
                  {revealed && opt.isCorrect && (
                    <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                  )}
                  {revealed && isSelected && !opt.isCorrect && (
                    <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                  )}
                </div>
                {revealed && <p className="mt-0.5 text-xs opacity-85">{opt.note}</p>}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3">
            <span className="text-xs text-slate-700">{item.trapAnalysis}</span>
            <Button
              size="sm"
              onClick={() => goTo((safeIdx + 1) % filteredTraps.length)}
              className="shrink-0 bg-slate-900 text-white"
            >
              下一题
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ==================== 3. Keyword Spotter (IELTS Part 1-4 Filter + Active Sentence Maker) ==================== */
function KeywordSpotterGame({
  isSpeaking,
  onPlay,
  onAddWin,
  listeningMemory,
  onRecordAttempt,
  onSaveSentence,
  onOpenVault,
}: {
  isSpeaking: boolean;
  onPlay: (text: string) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  listeningMemory: ListeningMemory;
  onRecordAttempt: (itemId: string, isCorrect: boolean) => void;
  onSaveSentence: (
    essayId: string,
    essayTitle: string,
    taskType: "Task 1" | "Task 2",
    text: string
  ) => void;
  onOpenVault: (tab: VaultTab) => void;
}) {
  const [partFilter, setPartFilter] = useState<"all" | "Part 1" | "Part 2" | "Part 3" | "Part 4">("all");
  const filteredSpots = useMemo(
    () =>
      partFilter === "all"
        ? LISTENING_SPOT_ITEMS
        : LISTENING_SPOT_ITEMS.filter((s) => s.partTag === partFilter),
    [partFilter]
  );
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [activeSentence, setActiveSentence] = useState("");
  const [sentenceSaved, setSentenceSaved] = useState(false);

  const safeIdx = idx % filteredSpots.length;
  const item = filteredSpots[safeIdx] ?? LISTENING_SPOT_ITEMS[0];
  const isMastered = listeningMemory.masteredIds.includes(item.id);
  const isMissed = listeningMemory.missedIds.includes(item.id);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim().toLowerCase().replace(/[.,!?]+$/g, "");
    if (!cleaned) return;
    const validList = [
      item.answer.toLowerCase(),
      ...(item.acceptableAnswers?.map((a) => a.toLowerCase()) ?? []),
    ];
    if (validList.includes(cleaned)) {
      setStatus("correct");
      onRecordAttempt(item.id, true);
      onAddWin(`盲听命中：${item.answer}`, "listening");
    } else {
      setStatus("wrong");
      onRecordAttempt(item.id, false);
    }
  };

  const goTo = (nextIdx: number) => {
    stopSpeaking();
    setIdx(nextIdx);
    setInput("");
    setStatus("idle");
    setShowHint(false);
    setShowTranscript(false);
    setActiveSentence("");
    setSentenceSaved(false);
  };

  const handleRandom = () => {
    if (filteredSpots.length <= 1) return;
    const next = Math.floor(Math.random() * filteredSpots.length);
    goTo(next === safeIdx ? (safeIdx + 1) % filteredSpots.length : next);
  };

  const handleSaveListeningSentence = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeSentence.trim().length < 6) return;
    onSaveSentence(
      `listen-sent-${item.id}`,
      `听力造句 · ${item.answer}`,
      "Task 2",
      activeSentence
    );
    onAddWin(`听力造句：${item.answer}`, "listening", activeSentence.trim());
    setSentenceSaved(true);
  };

  return (
    <Card className="border-stone-200 bg-white">
      <CardHeader className="pb-2 space-y-2">
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {LISTENING_PART_FILTERS.map((pf) => (
            <Button
              key={pf.id}
              size="xs"
              variant={partFilter === pf.id ? "default" : "outline"}
              onClick={() => {
                setPartFilter(pf.id);
                goTo(0);
              }}
              className={
                partFilter === pf.id ? "bg-slate-900 text-white shrink-0" : "shrink-0"
              }
            >
              {pf.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-stone-300 text-slate-700">
              {item.partTag} · {item.scene}
            </Badge>
            <span className="text-xs text-slate-500">
              {safeIdx + 1}/{filteredSpots.length}
            </span>
            {isMastered && (
              <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-medium text-teal-800">
                ✓ 已攻克
              </span>
            )}
            {isMissed && (
              <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-medium text-rose-700">
                待复习
              </span>
            )}
          </div>
          <div className="flex gap-1">
            <Button size="xs" variant="ghost" onClick={() => onOpenVault("listening")}>
              <BookMarked className="h-3.5 w-3.5 text-amber-600" />
              错题 ({listeningMemory.missedIds.length})
            </Button>
            <Button size="xs" variant="ghost" onClick={handleRandom}>
              <Dices className="h-3.5 w-3.5" />
              随机
            </Button>
            <Button size="xs" variant="ghost" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
              提示
            </Button>
            <Button size="xs" variant="ghost" onClick={() => setShowTranscript((t) => !t)}>
              原句
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <Button
          onClick={() => onPlay(item.audioText)}
          className="w-full sm:w-auto bg-slate-900 text-white hover:bg-slate-800"
        >
          {isSpeaking ? (
            <>
              <Square className="h-4 w-4" />
              停止
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" />
              播放句子
            </>
          )}
        </Button>

        {showHint && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs text-amber-900">
            {item.hint}
          </div>
        )}

        {showTranscript && (
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm text-slate-700">
            <div>{item.audioText}</div>
            <div className="mt-1 text-xs text-slate-500">{item.chineseMeaning}</div>
          </div>
        )}

        <form onSubmit={handleCheck} className="space-y-2.5">
          <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-sm leading-loose text-slate-800">
            <span>{item.promptBefore} </span>
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (status === "wrong") setStatus("idle");
              }}
              placeholder="输入听到的词..."
              className="mx-1 inline-block w-full sm:w-48 mt-1.5 sm:mt-0 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 sm:py-1 text-base sm:text-sm font-semibold text-slate-900 outline-none focus:border-teal-600"
            />
            <span> {item.promptAfter}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="sm" className="bg-teal-700 text-white hover:bg-teal-600">
              检查
            </Button>
            {status === "wrong" && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setInput(item.answer);
                  setStatus("correct");
                  setShowTranscript(true);
                }}
              >
                看答案
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => goTo((safeIdx + 1) % filteredSpots.length)}
            >
              下一题
            </Button>
          </div>
        </form>

        {status === "wrong" && (
          <p className="text-xs text-rose-700">再听一遍试试（留意单复数），或点上方“提示”。</p>
        )}

        {status === "correct" && (
          <div className="space-y-2.5 rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs text-teal-900">
                <strong>{item.answer}</strong> · {item.collocationTip}
              </div>
              <Button
                size="xs"
                onClick={() => goTo((safeIdx + 1) % filteredSpots.length)}
                className="shrink-0 bg-slate-900 text-white"
              >
                下一题
              </Button>
            </div>

            <form
              onSubmit={handleSaveListeningSentence}
              className="flex flex-wrap sm:flex-nowrap gap-2 border-t border-teal-200/70 pt-2.5"
            >
              <input
                type="text"
                value={activeSentence}
                onChange={(e) => {
                  setActiveSentence(e.target.value);
                  if (sentenceSaved) setSentenceSaved(false);
                }}
                placeholder={`趁热打铁：用 "${item.answer}" 造 1 句英文存进记忆本（选填）...`}
                className="flex-1 min-w-[180px] rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-base sm:text-xs outline-none focus:border-teal-600"
              />
              <Button
                type="submit"
                size="xs"
                disabled={activeSentence.trim().length < 6}
                className="bg-teal-700 text-white hover:bg-teal-600 shrink-0"
              >
                {sentenceSaved ? "已存入 ✓" : "存这句"}
              </Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
