"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MASTERY_WEAPONS,
  WEAPON_THEMES,
  type MasteryWeapon,
  type WeaponTheme,
} from "@/data/mastery-weapons";
import type { SkillCategory } from "@/data/ielts-content";
import type { WeaponMemoryRecord } from "@/lib/use-flow-store";
import type {
  DailyListeningItem,
  DailySpeakingItem,
  DailyVocabItem,
  DailyWritingItem,
} from "@/lib/daily-log";
import { VoiceRecorderWidget, type SpeakingSelfRating } from "./VoiceRecorderWidget";
import { speakEnglish, stopSpeaking, audioEngine } from "@/lib/sound";
import {
  Volume2,
  Square,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Eye,
  EyeOff,
  Compass,
  Coffee,
  Repeat2,
  PenLine,
  Mic,
  Headphones,
  Layers,
  Award,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  ClipboardCheck,
  Brain,
} from "lucide-react";

interface MasteryEngineProps {
  selectedWeaponId: string;
  onSelectWeaponId: (id: string) => void;
  masteredWeaponIds: string[];
  weaponMemory: Record<string, WeaponMemoryRecord>;
  onRecordWeaponShell: (weaponId: string, shellId: string) => void;
  onSaveWeaponCustomSentence: (weaponId: string, sentence: string) => void;
  onMarkWeaponMastered: (weaponId: string) => void;
  onToggleWeaponMastered: (weaponId: string) => void;
  onSaveWritingEntry: (
    id: string,
    title: string,
    taskType: "Task 1" | "Task 2",
    text: string
  ) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  onJumpToArsenal: () => void;
  onJumpToReport?: () => void;
  onJumpToReview?: () => void;
  onLogListening: (item: Omit<DailyListeningItem, "updatedAt">) => void;
  onLogVocab: (item: Omit<DailyVocabItem, "updatedAt">) => void;
  onLogSpeaking: (item: Omit<DailySpeakingItem, "updatedAt">) => void;
  onLogWriting: (item: Omit<DailyWritingItem, "updatedAt">) => void;
}

type StageIndex = 0 | 1 | 2 | 3 | 4 | 5;

const STAGE_META = [
  { label: "抓神髓", pct: 20, icon: Sparkles },
  { label: "听懂暗语", pct: 40, icon: Headphones },
  { label: "写作通杀", pct: 60, icon: PenLine },
  { label: "口语开口", pct: 80, icon: Mic },
  { label: "彻底摸透", pct: 100, icon: Award },
] as const;

function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  const out = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 2147483647;
  }
  for (let i = out.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 2147483647;
    const j = seed % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function MasteryEngine({
  selectedWeaponId,
  onSelectWeaponId,
  masteredWeaponIds,
  weaponMemory,
  onRecordWeaponShell,
  onSaveWeaponCustomSentence,
  onMarkWeaponMastered,
  onToggleWeaponMastered,
  onSaveWritingEntry,
  onAddWin,
  onJumpToArsenal,
  onJumpToReport,
  onJumpToReview,
  onLogListening,
  onLogVocab,
  onLogSpeaking,
  onLogWriting,
}: MasteryEngineProps) {
  const weapon: MasteryWeapon = useMemo(() => {
    return (
      MASTERY_WEAPONS.find((w) => w.id === selectedWeaponId) ?? MASTERY_WEAPONS[0]
    );
  }, [selectedWeaponId]);

  const mem = weaponMemory[weapon.id];

  // Weapon picker drawer
  const [mapOpen, setMapOpen] = useState(false);
  const [themeFilter, setThemeFilter] = useState<"全部" | WeaponTheme>("全部");

  // Stage state
  const [stage, setStage] = useState<StageIndex>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [slowAudio, setSlowAudio] = useState(false);

  // Stage 0: Intuition Check
  const [stage0Pick, setStage0Pick] = useState<number | null>(null);

  // Stage 1: Listening Paraphrase Trap (Audio-first, pure Chinese choices)
  const [listenPick, setListenPick] = useState<number | null>(null);
  const [showListenScript, setShowListenScript] = useState(false);

  // Stage 2: Writing 3-Shell Cloze + Active Transfer
  const [shellIdx, setShellIdx] = useState(0);
  const [clozeInput, setClozeInput] = useState("");
  const [solvedShellIds, setSolvedShellIds] = useState<string[]>(
    () => mem?.completedShellIds ?? []
  );
  const [clozeWrongHint, setClozeWrongHint] = useState(false);
  const [showCustomTransfer, setShowCustomTransfer] = useState(false);
  const [customDraft, setCustomDraft] = useState(
    () => mem?.customSentence ?? ""
  );
  const [customSaved, setCustomSaved] = useState(false);

  // Stage 3: Speaking 3-Beat Karaoke + Swappable Ending + iPhone Voice Check
  const [endingIdx, setEndingIdx] = useState(0);
  const [spokeConfirmed, setSpokeConfirmed] = useState(false);
  const [speakingRating, setSpeakingRating] = useState<SpeakingSelfRating | undefined>(
    undefined
  );
  const [recordedDurationSec, setRecordedDurationSec] = useState<number>(0);
  const [voiceRecordingId, setVoiceRecordingId] = useState<string>("");

  // Stage 4: 5-Second Boss Check
  const [bossPick, setBossPick] = useState<string | null>(null);
  const [sessionMasteryCommitted, setSessionMasteryCommitted] = useState(false);

  // Stage 5: Done rest state
  const [restMode, setRestMode] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const resetStageStateForWeapon = (nextWeapon: MasteryWeapon) => {
    stopSpeaking();
    setIsSpeaking(false);
    setStage(0);
    setStage0Pick(null);
    setListenPick(null);
    setShowListenScript(false);
    setShellIdx(0);
    setClozeInput("");
    setSolvedShellIds(weaponMemory[nextWeapon.id]?.completedShellIds ?? []);
    setClozeWrongHint(false);
    setShowCustomTransfer(false);
    setCustomDraft(weaponMemory[nextWeapon.id]?.customSentence ?? "");
    setCustomSaved(false);
    setEndingIdx(0);
    setSpokeConfirmed(false);
    setSpeakingRating(undefined);
    setRecordedDurationSec(0);
    setVoiceRecordingId("");
    setBossPick(null);
    setSessionMasteryCommitted(false);
    setRestMode(false);
  };

  const switchWeapon = (nextWeapon: MasteryWeapon) => {
    onSelectWeaponId(nextWeapon.id);
    resetStageStateForWeapon(nextWeapon);
    setMapOpen(false);
  };

  const playAudio = (text: string, rateOverride?: number) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    speakEnglish(text, {
      rate: rateOverride ?? (slowAudio ? 0.78 : 0.92),
      lang: "en-GB",
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const playFreshAudio = (text: string, rateOverride?: number) => {
    stopSpeaking();
    speakEnglish(text, {
      rate: rateOverride ?? (slowAudio ? 0.78 : 0.92),
      lang: "en-GB",
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  // Current writing shell
  const activeShell = weapon.writingShells[shellIdx] ?? weapon.writingShells[0];
  const allSolvedShells = useMemo(() => {
    return Array.from(
      new Set([...(mem?.completedShellIds ?? []), ...solvedShellIds])
    );
  }, [mem?.completedShellIds, solvedShellIds]);
  const isCurrentShellSolved = allSolvedShells.includes(activeShell.id);

  const shellWordChips = useMemo(() => {
    const words = activeShell.targetFill.split(" ");
    const shuffled = deterministicShuffle(words, activeShell.id);
    if (
      shuffled.length >= 2 &&
      shuffled.every((w, idx) => w === words[idx])
    ) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  }, [activeShell]);

  const bossOptions = useMemo(() => {
    return deterministicShuffle(
      [weapon.bossCheck.correctEn, ...weapon.bossCheck.distractorsEn],
      weapon.id + "-boss"
    );
  }, [weapon]);

  const filteredMapWeapons = useMemo(() => {
    if (themeFilter === "全部") return MASTERY_WEAPONS;
    return MASTERY_WEAPONS.filter((w) => w.theme === themeFilter);
  }, [themeFilter]);

  // Handlers
  const handleStage0Pick = (idx: number) => {
    if (stage0Pick !== null) return;
    setStage0Pick(idx);
    const opt = weapon.quickCheck.options[idx];
    if (opt.isCorrect) {
      audioEngine.playSuccessChime();
    }
    onLogVocab({
      id: `weapon-${weapon.id}`,
      phrase: weapon.phrase,
      meaning: weapon.meaningZh,
      status: opt.isCorrect ? "mastered" : "shaky",
      source: "weapon",
    });
    playFreshAudio(weapon.phrase, 0.88);
  };

  const handleListenPick = (idx: number) => {
    if (listenPick !== null) return;
    setListenPick(idx);
    const opt = weapon.listeningDrill.options[idx];
    if (opt.isCorrect) {
      audioEngine.playSuccessChime();
    }
    onLogListening({
      id: `weapon-l-${weapon.id}`,
      kind: "weapon",
      label: weapon.phrase,
      detail: `${weapon.listeningDrill.partTag} · 替换 ${weapon.listeningDrill.paraphraseExamEn}`,
      status: opt.isCorrect ? "correct" : "wrong",
      wrongInput: opt.isCorrect ? undefined : opt.labelZh,
    });
  };

  const checkClozeValue = (raw: string, usedCheatHint = false) => {
    const clean = normalizeAnswer(raw);
    const target = normalizeAnswer(activeShell.targetFill);
    const base = normalizeAnswer(weapon.phrase);
    if (clean === target || clean === base) {
      setClozeWrongHint(false);
      if (!allSolvedShells.includes(activeShell.id)) {
        setSolvedShellIds((prev) => [...prev, activeShell.id]);
        onRecordWeaponShell(weapon.id, activeShell.id);
      }
      audioEngine.playSuccessChime();
      const fullEn = `${activeShell.beforeBlank} ${activeShell.targetFill} ${activeShell.afterBlank}`;
      onLogWriting({
        id: `shell-${weapon.id}-${activeShell.id}`,
        title: activeShell.topicTag,
        expression: weapon.phrase,
        sampleSentence: fullEn,
        status: usedCheatHint || clozeWrongHint ? "shaky" : "mastered",
        note: usedCheatHint || clozeWrongHint ? "填词时卡壳用了提示，建议再默写一遍" : undefined,
      });
      playFreshAudio(fullEn, 0.92);
      return true;
    }
    return false;
  };

  const handleClozeChange = (val: string, usedCheatHint = false) => {
    setClozeInput(val);
    setClozeWrongHint(false);
    checkClozeValue(val, usedCheatHint);
  };

  const handleTapChip = (word: string) => {
    if (isCurrentShellSolved) return;
    const next = clozeInput.trim() ? `${clozeInput.trim()} ${word}` : word;
    setClozeInput(next);
    const targetWordCount = activeShell.targetFill.split(" ").length;
    const matched = checkClozeValue(next);
    if (!matched && next.split(/\s+/).length >= targetWordCount) {
      setClozeWrongHint(true);
      onLogWriting({
        id: `shell-${weapon.id}-${activeShell.id}`,
        title: activeShell.topicTag,
        expression: weapon.phrase,
        status: "shaky",
        note: `词序或拼写有误（曾拼成 ${next}）`,
      });
    }
  };

  const handleSelectShell = (idx: number) => {
    stopSpeaking();
    setIsSpeaking(false);
    setShellIdx(idx);
    setClozeInput("");
    setClozeWrongHint(false);
  };

  const customHasWeapon = useMemo(() => {
    const lower = customDraft.toLowerCase();
    return weapon.realLifeTransfer.keywords.every((kw) =>
      lower.includes(kw.toLowerCase())
    );
  }, [customDraft, weapon.realLifeTransfer.keywords]);

  const handleSaveCustomTransfer = () => {
    const trimmed = customDraft.trim();
    if (!trimmed) return;
    onSaveWeaponCustomSentence(weapon.id, trimmed);
    onSaveWritingEntry(
      `weapon-${weapon.id}`,
      `一招吃透 #${weapon.num} · ${weapon.phrase}`,
      "Task 2",
      trimmed
    );
    audioEngine.playSuccessChime();
    setCustomSaved(true);
    playFreshAudio(trimmed, 0.92);
  };

  const commitWeaponMasteryOnce = (bossCorrect: boolean) => {
    if (sessionMasteryCommitted) return;
    setSessionMasteryCommitted(true);
    onMarkWeaponMastered(weapon.id);
    onLogVocab({
      id: `weapon-${weapon.id}`,
      phrase: weapon.phrase,
      meaning: weapon.meaningZh,
      status: bossCorrect ? "mastered" : "shaky",
      source: "weapon",
    });
    if (listenPick === null) {
      onLogListening({
        id: `weapon-l-${weapon.id}`,
        kind: "weapon",
        label: weapon.phrase,
        detail: `${weapon.listeningDrill.partTag} · 替换 ${weapon.listeningDrill.paraphraseExamEn}`,
        status: "correct",
      });
    }
    if (!spokeConfirmed && recordedDurationSec === 0) {
      onLogSpeaking({
        id: `weapon-sp-${weapon.id}`,
        title: `#${weapon.num} ${weapon.phrase}（${weapon.speakingRescue.partTag}）`,
        sentence: fullSpokenSentence,
        status: speakingRating ?? "fluent",
      });
    }
    if (allSolvedShells.length === 0 && weapon.writingShells[0]) {
      const sh = weapon.writingShells[0];
      onLogWriting({
        id: `shell-${weapon.id}-${sh.id}`,
        title: sh.topicTag,
        expression: weapon.phrase,
        sampleSentence: `${sh.beforeBlank} ${sh.targetFill} ${sh.afterBlank}`,
        status: "mastered",
      });
    }
    onAddWin(
      `彻底摸透第 ${weapon.num} 招：${weapon.phrase}`,
      "paraphrase",
      weapon.meaningZh
    );
  };

  const handleBossPick = (opt: string) => {
    if (bossPick !== null) return;
    setBossPick(opt);
    const ok = opt === weapon.bossCheck.correctEn;
    if (ok) {
      audioEngine.playSuccessChime();
      playFreshAudio(opt, 0.92);
    }
    // Immediately mark weapon mastered so answering the final check always counts as done
    commitWeaponMasteryOnce(ok);
  };

  const handleCompleteMastery = () => {
    stopSpeaking();
    setIsSpeaking(false);
    commitWeaponMasteryOnce(bossPick === weapon.bossCheck.correctEn);
    setStage(5);
  };

  const nextWeapon = useMemo(() => {
    const unmastered = MASTERY_WEAPONS.filter(
      (w) => !masteredWeaponIds.includes(w.id) && w.id !== weapon.id
    );
    if (unmastered.length > 0) return unmastered[0];
    const idx = MASTERY_WEAPONS.findIndex((w) => w.id === weapon.id);
    return MASTERY_WEAPONS[(idx + 1) % MASTERY_WEAPONS.length];
  }, [masteredWeaponIds, weapon.id]);

  const currentSpeakEnding =
    weapon.speakingRescue.swapEndings[endingIdx] ??
    weapon.speakingRescue.swapEndings[0];

  const fullSpokenSentence = `${weapon.speakingRescue.beats[0].en} ${weapon.speakingRescue.beats[1].en} ${currentSpeakEnding.en}`;

  const isWeaponMastered = masteredWeaponIds.includes(weapon.id);
  const allWeaponsMastered = masteredWeaponIds.length >= MASTERY_WEAPONS.length;
  const totalMasteryPct = Math.round(
    (masteredWeaponIds.length / MASTERY_WEAPONS.length) * 100
  );

  const masteryPct =
    stage === 5 || isWeaponMastered
      ? 100
      : stage === 0
        ? 15
        : stage === 1
          ? 35
          : stage === 2
            ? 58
            : stage === 3
              ? 80
              : 92;

  return (
    <div className="mx-auto max-w-xl space-y-3.5">
      {/* Compact Top Weapon Bar — zero clutter */}
      <div className="rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2">
            <span
              className={`inline-flex h-6 shrink-0 items-center rounded-lg px-2 text-[11px] font-semibold text-white ${
                isWeaponMastered ? "bg-emerald-600" : "bg-teal-700"
              }`}
            >
              第 {weapon.num} 招
            </span>
            <span className="truncate text-xs sm:text-sm font-semibold text-slate-900">
              {weapon.phrase}
            </span>
            <span className="hidden sm:inline text-xs text-slate-400">
              · {weapon.meaningZh}
            </span>
            {isWeaponMastered && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                已学完
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!isWeaponMastered && (
              <button
                type="button"
                onClick={() => {
                  onMarkWeaponMastered(weapon.id);
                  switchWeapon(nextWeapon);
                }}
                title="之前已经学过这招，直接标记已掌握并跳下一招"
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-500 hover:border-teal-400 hover:text-teal-700 transition"
              >
                <span>学过了·跳过</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMapOpen((o) => !o)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-teal-400 hover:bg-teal-50/50 transition"
            >
              <Compass className="h-3.5 w-3.5 text-teal-700" />
              <span>换一招 ({masteredWeaponIds.length}/{MASTERY_WEAPONS.length})</span>
              {mapOpen ? (
                <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Weapon Map */}
        {mapOpen && (
          <div className="mt-3 space-y-2.5 border-t border-stone-100 pt-3">
            <div className="flex flex-wrap gap-1">
              {WEAPON_THEMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setThemeFilter(t)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                    themeFilter === t
                      ? "bg-slate-900 text-white"
                      : "bg-stone-100 text-slate-600 hover:bg-stone-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-64 overflow-y-auto pr-0.5">
              {filteredMapWeapons.map((w) => {
                const done = masteredWeaponIds.includes(w.id);
                const active = w.id === weapon.id;
                return (
                  <div
                    key={w.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition ${
                      active
                        ? "border-teal-600 bg-teal-50/70"
                        : done
                        ? "border-teal-200 bg-white hover:border-teal-400"
                        : "border-stone-200 bg-stone-50/50 hover:border-stone-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => switchWeapon(w)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono text-slate-400">
                          #{w.num}
                        </span>
                        <span className="truncate text-xs font-bold text-slate-900">
                          {w.phrase}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-slate-500">
                        {w.meaningZh}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWeaponMastered(w.id)}
                      title={done ? "取消已学标记" : "标记为已学过"}
                      className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                        done
                          ? "bg-teal-50 text-teal-700 hover:bg-teal-100"
                          : "border border-stone-200 bg-white text-slate-400 hover:border-teal-400 hover:text-teal-700"
                      }`}
                    >
                      {done ? "✓ 已学" : "标已学"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Clear Completed Status Strip when viewing an already-mastered weapon */}
        {isWeaponMastered && stage < 5 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/75 px-3 py-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                第 {weapon.num} 招已学完 · 已入武器库与遗忘曲线（全库{" "}
                {masteredWeaponIds.length}/{MASTERY_WEAPONS.length}）
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setStage(5);
                }}
                className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100/70 transition"
              >
                看通关结业单
              </button>
              {!allWeaponsMastered && (
                <button
                  type="button"
                  onClick={() => switchWeapon(nextWeapon)}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-800 transition"
                >
                  <span>下一招未学 (#{nextWeapon.num})</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* 5-Stage Mastery Bar */}
        {stage < 5 && (
          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500">
                {isWeaponMastered ? (
                  <strong className="text-emerald-700">
                    ✓ 本招 5 步已全部学完（可点任意步骤回看复习）
                  </strong>
                ) : (
                  <>
                    一招吃透进度 ·{" "}
                    <strong className="text-teal-800">
                      第 {stage + 1}/5 步 ·{" "}
                      {STAGE_META[Math.min(stage, STAGE_META.length - 1)].label}
                    </strong>
                  </>
                )}
              </span>
              <span
                className={`font-mono font-semibold ${
                  isWeaponMastered ? "text-emerald-700" : "text-teal-700"
                }`}
              >
                {masteryPct}%
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {STAGE_META.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setIsSpeaking(false);
                    setStage(idx as StageIndex);
                  }}
                  title={`跳到第 ${idx + 1} 步：${m.label}`}
                  className="group space-y-1 text-left"
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isWeaponMastered
                        ? "bg-emerald-500"
                        : idx < stage
                          ? "bg-teal-600"
                          : idx === stage
                            ? "bg-teal-500"
                            : "bg-stone-200 group-hover:bg-stone-300"
                    }`}
                  />
                  <div
                    className={`text-[10px] text-center truncate ${
                      isWeaponMastered
                        ? "font-semibold text-emerald-700"
                        : idx === stage
                          ? "font-semibold text-teal-800"
                          : idx < stage
                            ? "text-teal-700/80"
                            : "text-slate-400"
                    }`}
                  >
                    {isWeaponMastered || idx < stage ? `✓ ${m.label}` : m.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================== STAGE 0: 10 秒听感入耳（零大片英文！） ==================== */}
      {stage === 0 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-50">
                第 1 步 · 先用耳朵认识这 1 招
              </Badge>
              <span className="text-[11px] text-slate-400">{weapon.theme}</span>
            </div>

            {/* Warm Chinese Story Intro */}
            <div className="space-y-1.5">
              <h1 className="text-base sm:text-lg font-bold leading-snug text-slate-900">
                {weapon.hookTitle}
              </h1>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                {weapon.storyHookZh}
              </p>
            </div>

            {/* Giant Tactile Audio Weapon Card — chunked so eyes never struggle */}
            <div className="rounded-2xl border border-teal-200/90 bg-gradient-to-b from-teal-50/70 to-white p-4 sm:p-5 space-y-4">
              <button
                type="button"
                onClick={() => playFreshAudio(weapon.phrase, slowAudio ? 0.76 : 0.9)}
                className="w-full text-left group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 group-hover:text-teal-800 transition">
                      {weapon.phrase}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-teal-800">
                      {weapon.meaningZh}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      替代初级大白话：{weapon.replacePlain}
                    </div>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-xs group-hover:bg-teal-600 transition">
                    <Volume2 className="h-5 w-5" />
                  </div>
                </div>
              </button>

              {/* Bite-sized Rhythm Breakdown */}
              <div className="flex flex-wrap gap-2 pt-1">
                {weapon.rhythmParts.map((part) => (
                  <button
                    key={part.en}
                    type="button"
                    onClick={() => playFreshAudio(part.en, 0.85)}
                    className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-left hover:border-teal-400 transition"
                  >
                    <div className="text-sm font-bold text-slate-900">
                      {part.en}
                    </div>
                    <div className="text-[11px] text-slate-500">{part.zh}</div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-teal-100">
                <span className="text-[11px] text-slate-500">
                  点上面任意词块就能听，嘴里跟着含糊念一遍就行
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = !slowAudio;
                    setSlowAudio(next);
                    playFreshAudio(weapon.phrase, next ? 0.76 : 0.92);
                  }}
                  className={`rounded-lg border px-2 py-0.5 text-[11px] font-medium transition ${
                    slowAudio
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-stone-200 bg-white text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {slowAudio ? "🐢 0.8x 慢速中" : "🐢 放慢听"}
                </button>
              </div>
            </div>

            {/* 5-Second Intuition Check */}
            <div className="space-y-2.5">
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                5 秒小测：{weapon.quickCheck.promptZh}
              </div>

              <div className="grid gap-2">
                {weapon.quickCheck.options.map((opt, idx) => {
                  const picked = stage0Pick !== null;
                  const selected = stage0Pick === idx;
                  return (
                    <button
                      key={opt.enSnippet}
                      type="button"
                      disabled={picked}
                      onClick={() => handleStage0Pick(idx)}
                      className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                        !picked
                          ? "border-stone-200 bg-stone-50/50 hover:border-teal-500 hover:bg-teal-50/30"
                          : opt.isCorrect
                          ? "border-teal-500 bg-teal-50 text-teal-950"
                          : selected
                          ? "border-amber-300 bg-amber-50 text-amber-950"
                          : "border-stone-200 bg-stone-50/40 text-slate-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold">
                          {opt.labelZh}
                        </span>
                        {picked && opt.isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                        )}
                      </div>
                      <div className="mt-0.5 text-xs font-mono opacity-80">
                        {opt.enSnippet}
                      </div>
                      {picked && (selected || opt.isCorrect) && (
                        <div className="mt-1.5 text-xs leading-relaxed opacity-90">
                          {opt.feedbackZh}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {stage0Pick !== null && (
              <div className="flex justify-end pt-1">
                <Button
                  size="lg"
                  onClick={() => {
                    stopSpeaking();
                    setIsSpeaking(false);
                    setStage(1);
                  }}
                  className="w-full sm:w-auto rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                >
                  去实战听力：用耳朵抓这 1 招
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STAGE 1: 听力抓暗语（先听后看 + 纯中文选项！） ==================== */}
      {stage === 1 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                第 2 步 · 听力实战（不看英文也能懂！）
              </Badge>
              <span className="text-[11px] text-slate-400">
                {weapon.listeningDrill.partTag}
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-slate-500">
                场景：{weapon.listeningDrill.scenarioZh}
              </p>
              <p className="text-base font-bold text-slate-900">
                {weapon.listeningDrill.questionZh}
              </p>
            </div>

            {/* Audio-First Play Hero */}
            <div className="space-y-2">
              <Button
                size="lg"
                onClick={() => playAudio(weapon.listeningDrill.audioText)}
                className="w-full h-13 rounded-2xl bg-amber-600 text-white hover:bg-amber-500 text-sm font-semibold shadow-xs"
              >
                {isSpeaking ? (
                  <>
                    <Square className="h-4 w-4" />
                    停止播放
                  </>
                ) : (
                  <>
                    <Volume2 className="h-5 w-5" />
                    点我听 6 秒真题原声（耳朵抓「{weapon.phrase}」）
                  </>
                )}
              </Button>

              <div className="flex items-center justify-between text-xs px-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = !slowAudio;
                    setSlowAudio(next);
                    playFreshAudio(
                      weapon.listeningDrill.audioText,
                      next ? 0.78 : 0.92
                    );
                  }}
                  className={`rounded-md border px-2 py-0.5 transition ${
                    slowAudio
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-stone-200 text-slate-500"
                  }`}
                >
                  {slowAudio ? "🐢 慢速播放中" : "🐢 觉得快？放慢听"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowListenScript((s) => !s)}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-700"
                >
                  {showListenScript ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      藏起英文
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      实在没听清？偷看 1 句
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* English transcript HIDDEN by default so tired eyes never get overloaded */}
            {(showListenScript || listenPick !== null) && (
              <div className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                {weapon.listeningDrill.audioText}
              </div>
            )}

            {/* Pure Chinese Options — zero reading fatigue! */}
            <div className="space-y-2">
              {weapon.listeningDrill.options.map((opt, idx) => {
                const revealed = listenPick !== null;
                const selected = listenPick === idx;
                return (
                  <button
                    key={opt.labelZh}
                    type="button"
                    disabled={revealed}
                    onClick={() => handleListenPick(idx)}
                    className={`w-full min-h-[50px] rounded-xl border px-4 py-3 text-left transition ${
                      !revealed
                        ? "border-stone-200 bg-white hover:border-amber-400 hover:bg-amber-50/30"
                        : opt.isCorrect
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : selected
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-stone-50/40 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{opt.labelZh}</span>
                      {revealed && opt.isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                      )}
                    </div>
                    {revealed && (selected || opt.isCorrect) && (
                      <p className="mt-1 text-xs opacity-85">{opt.noteZh}</p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* IELTS Paraphrase Secret Card */}
            {listenPick !== null && (
              <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                <div className="text-xs font-bold text-amber-950">
                  🎯 雅思听力同义替换揭秘（刚刚你已经听懂了！）
                </div>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/90 border border-stone-200 p-2.5">
                    <div className="text-[10px] text-slate-400">试卷题干常写</div>
                    <div className="mt-0.5 font-semibold text-slate-700">
                      {weapon.listeningDrill.paraphraseExamEn}
                    </div>
                  </div>
                  <div className="rounded-xl bg-teal-50/90 border border-teal-200 p-2.5">
                    <div className="text-[10px] text-teal-700">音频里悄悄换成</div>
                    <div className="mt-0.5 font-bold text-teal-950">
                      {weapon.listeningDrill.paraphraseAudioEn}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-amber-950/90 leading-relaxed">
                  {weapon.listeningDrill.paraphraseTipZh}
                </p>
                <div className="flex justify-end">
                  <Button
                    onClick={() => {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setStage(2);
                    }}
                    className="w-full sm:w-auto rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                  >
                    第 3 步：看它如何通杀 3 道雅思大作文
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STAGE 2: 写作变身术（1 招通吃 3 道顾家北/Simon 真题） ==================== */}
      {stage === 2 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-50">
                第 3 步 · 作文表达打卡（1 招通吃 3 题）
              </Badge>
              <span className="text-xs font-medium text-indigo-700">
                已打通 {allSolvedShells.length} / {weapon.writingShells.length} 题
              </span>
            </div>

            <p className="text-xs text-slate-500">
              填通任意 1 个真题场景，就会自动记入今日「打卡单 → ④ 作文表达」；也能顺手自造 1 句专属作文句发给老师看：
            </p>

            {/* 3-Topic Shell Switcher */}
            <div className="grid grid-cols-3 gap-1.5">
              {weapon.writingShells.map((sh, idx) => {
                const done = allSolvedShells.includes(sh.id);
                const active = idx === shellIdx;
                return (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => handleSelectShell(idx)}
                    className={`rounded-xl border px-2.5 py-2 text-left transition ${
                      active
                        ? "border-indigo-600 bg-indigo-50/80 text-indigo-950"
                        : done
                        ? "border-teal-300 bg-teal-50/40 text-teal-900"
                        : "border-stone-200 bg-stone-50/50 text-slate-600 hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold">场景 {idx + 1}</span>
                      {done && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      )}
                    </div>
                    <div className="mt-0.5 truncate text-[10px] opacity-80">
                      {sh.topicTag.replace(/^[^·]+·\s*/, "")}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Cloze Shell Card */}
            <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/30 p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-indigo-900">
                  {activeShell.topicTag}
                </span>
                <span className="text-slate-500">{activeShell.questionZh}</span>
              </div>

              {/* Scaffolded Sentence with Chinese Glosses Underneath */}
              <div className="rounded-xl bg-white border border-stone-200 p-3.5 space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-2 text-base font-semibold text-slate-900">
                  <span className="inline-flex flex-col">
                    <span>{activeShell.beforeBlank}</span>
                    <span className="text-[10px] font-normal text-slate-400">
                      {activeShell.beforeZh}
                    </span>
                  </span>

                  <span
                    className={`inline-flex flex-col rounded-lg px-2.5 py-0.5 ${
                      isCurrentShellSolved
                        ? "bg-teal-100 text-teal-900"
                        : "bg-indigo-100/80 text-indigo-900 border border-dashed border-indigo-400"
                    }`}
                  >
                    <span>
                      {isCurrentShellSolved
                        ? activeShell.targetFill
                        : clozeInput.trim() || "____（填入今日招式）____"}
                    </span>
                    <span className="text-[10px] font-normal opacity-75">
                      {weapon.meaningZh}
                    </span>
                  </span>

                  <span className="inline-flex flex-col">
                    <span>{activeShell.afterBlank}</span>
                    <span className="text-[10px] font-normal text-slate-400">
                      {activeShell.afterZh}
                    </span>
                  </span>
                </div>
              </div>

              {!isCurrentShellSolved ? (
                <div className="space-y-2.5">
                  {/* Dual Mode: Easy Type OR 1-Tap Chips */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={clozeInput}
                      onChange={(e) => handleClozeChange(e.target.value)}
                      placeholder={`手打「${activeShell.targetFill}」或点下面词块拼…`}
                      className="flex-1 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-base sm:text-sm outline-none focus:border-indigo-600"
                    />
                    {clozeInput && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setClozeInput("");
                          setClozeWrongHint(false);
                        }}
                        title="清空重填"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>

                  {/* Lazy-friendly Tap Chips for Work-Break Mobile Use */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 mr-0.5">
                      懒得打字？点词拼进去：
                    </span>
                    {shellWordChips.map((w, i) => (
                      <button
                        key={`${w}-${i}`}
                        type="button"
                        onClick={() => handleTapChip(w)}
                        className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 active:scale-95 transition"
                      >
                        {w}
                      </button>
                    ))}
                  </div>

                  {clozeWrongHint && (
                    <div className="flex items-center justify-between rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs text-amber-900">
                      <span>顺序或拼写差一点点，标准答案是：{activeShell.targetFill}</span>
                      <button
                        type="button"
                        onClick={() => handleClozeChange(activeShell.targetFill, true)}
                        className="font-semibold text-amber-800 underline ml-2 shrink-0"
                      >
                        一键填对
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2 rounded-xl border border-teal-200 bg-teal-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-teal-900">
                      ✨ 7.5 级句子已成型！{activeShell.fullZh}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        playFreshAudio(
                          `${activeShell.beforeBlank} ${activeShell.targetFill} ${activeShell.afterBlank}`,
                          0.92
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-800 hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      听整句
                    </button>
                  </div>
                  <p className="text-[11px] text-teal-900/80">
                    考官视角：{activeShell.whyBand75}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-teal-200/70 pt-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                      已自动记入「今日打卡单 · 作文表达」
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onLogWriting({
                          id: `shell-${weapon.id}-${activeShell.id}`,
                          title: activeShell.topicTag,
                          expression: weapon.phrase,
                          sampleSentence: `${activeShell.beforeBlank} ${activeShell.targetFill} ${activeShell.afterBlank}`,
                          status: "shaky",
                          note: "手动标为写作还不熟练，待二刷巩固",
                        })
                      }
                      className="rounded-lg border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900 hover:bg-amber-100"
                    >
                      标为还不熟练
                    </button>
                  </div>
                  {shellIdx < weapon.writingShells.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleSelectShell(shellIdx + 1)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline pt-0.5"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      再试下一个完全不同的真题场景 →
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Optional Real-Life Personal Sentence Transfer */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-3">
              <button
                type="button"
                onClick={() => setShowCustomTransfer((s) => !s)}
                className="w-full flex items-center justify-between text-left text-xs font-semibold text-slate-700"
              >
                <span className="inline-flex items-center gap-1.5">
                  <PenLine className="h-3.5 w-3.5 text-teal-700" />
                  进阶加餐（可选）：用这招写 1 句你自己的工作/生活话
                  {mem?.customSentence && (
                    <Badge className="bg-teal-100 text-teal-800 text-[10px]">
                      已存 1 句
                    </Badge>
                  )}
                </span>
                {showCustomTransfer ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {showCustomTransfer && (
                <div className="mt-2.5 space-y-2 border-t border-stone-200/80 pt-2.5">
                  <p className="text-xs text-slate-600">
                    {weapon.realLifeTransfer.promptZh}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white border border-stone-200 px-3 py-2 text-[11px] text-slate-500">
                    <span>
                      参考例子：{weapon.realLifeTransfer.starterHintEn}（
                      {weapon.realLifeTransfer.starterHintZh}）
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomDraft(weapon.realLifeTransfer.starterHintEn);
                        setCustomSaved(false);
                      }}
                      className="font-semibold text-teal-700 hover:underline shrink-0"
                    >
                      照这个改
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customDraft}
                      onChange={(e) => {
                        setCustomDraft(e.target.value);
                        setCustomSaved(false);
                      }}
                      placeholder={`造 1 句带 ${weapon.phrase} 的自己的话...`}
                      className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-base sm:text-xs outline-none focus:border-teal-600"
                    />
                    <Button
                      size="sm"
                      disabled={!customHasWeapon}
                      onClick={handleSaveCustomTransfer}
                      className="bg-teal-700 text-white hover:bg-teal-600 disabled:opacity-45 shrink-0"
                    >
                      {customSaved ? "已记入作文打卡 ✓" : "存这句并打卡"}
                    </Button>
                  </div>
                  {customDraft.trim().length > 4 && !customHasWeapon && (
                    <p className="text-[11px] text-amber-700">
                      提示：记得把今天的关键词（{weapon.realLifeTransfer.keywords.join(" + ")}）放进句子里哦！
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-400">
                {allSolvedShells.length === 0
                  ? "先填通至少 1 个场景就能解锁下一步"
                  : `已亲手套出 ${allSolvedShells.length} 个高分真题句！`}
              </span>
              <Button
                disabled={allSolvedShells.length === 0}
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setVoiceRecordingId(`weapon-${weapon.id}-${Date.now()}`);
                  setStage(3);
                }}
                className="rounded-xl bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-45"
              >
                第 4 步：口语脱口而出
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ==================== STAGE 3: 口语救场王（3 拍跟读 + 一键换你的真实答案） ==================== */}
      {stage === 3 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-50">
                第 4 步 · 口语救场（只顺这 1 句）
              </Badge>
              <span className="text-[11px] text-slate-400">
                {weapon.speakingRescue.partTag}
              </span>
            </div>

            {/* Examiner Question Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50/70 p-3.5">
              <div className="space-y-0.5">
                <div className="text-[11px] font-semibold text-slate-500">
                  考官发问：
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {weapon.speakingRescue.examinerZh}
                </div>
                <div className="text-xs text-slate-500">
                  “{weapon.speakingRescue.examinerEn}”
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => playFreshAudio(weapon.speakingRescue.examinerEn, 0.94)}
                className="shrink-0 bg-white"
              >
                <Volume2 className="h-4 w-4 text-rose-600" />
                听问题
              </Button>
            </div>

            {/* 3-Beat Karaoke Strip */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  拆成 3 小拍（点任意一拍听节奏，不用一口气背长句）：
                </span>
                <button
                  type="button"
                  onClick={() => playFreshAudio(fullSpokenSentence, slowAudio ? 0.8 : 0.92)}
                  className="inline-flex items-center gap-1 font-semibold text-rose-700 hover:underline"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  听 3 拍连读
                </button>
              </div>

              <div className="grid gap-2">
                {[
                  weapon.speakingRescue.beats[0],
                  weapon.speakingRescue.beats[1],
                  {
                    en: currentSpeakEnding.en,
                    zh: currentSpeakEnding.zh,
                    isWeapon: false,
                  },
                ].map((beat, idx) => (
                  <button
                    key={`${idx}-${beat.en}`}
                    type="button"
                    onClick={() => playFreshAudio(beat.en, 0.88)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                      beat.isWeapon
                        ? "border-rose-300 bg-rose-50/70"
                        : "border-stone-200 bg-white hover:border-rose-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-rose-500">
                          第 {idx + 1} 拍
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {beat.en}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 pl-9">
                        {beat.zh}
                      </div>
                    </div>
                    <Volume2 className="h-4 w-4 shrink-0 text-rose-500" />
                  </button>
                ))}
              </div>
            </div>

            {/* 1-Tap Personal Ending Swapper */}
            <div className="space-y-1.5 rounded-xl border border-stone-200 bg-stone-50/60 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                <Repeat2 className="h-3.5 w-3.5 text-rose-600" />
                把第 3 拍换成更像你的真实回答（点一下立刻变身并朗读）：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {weapon.speakingRescue.swapEndings.map((end, idx) => (
                  <button
                    key={end.en}
                    type="button"
                    onClick={() => {
                      setEndingIdx(idx);
                      playFreshAudio(
                        `${weapon.speakingRescue.beats[0].en} ${weapon.speakingRescue.beats[1].en} ${end.en}`,
                        0.92
                      );
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                      endingIdx === idx
                        ? "border-rose-500 bg-rose-600 text-white font-medium"
                        : "border-stone-200 bg-white text-slate-700 hover:border-rose-300"
                    }`}
                  >
                    {end.zh}
                  </button>
                ))}
              </div>
            </div>

            {/* iPhone-Adapted Voice Recording & Self-Check Playback */}
            <VoiceRecorderWidget
              recordingId={voiceRecordingId || `weapon-${weapon.id}`}
              label="语音录入 + 回放检验（支持 iPhone Safari，录完自动追加保存不覆盖历史）"
              currentRating={speakingRating}
              onRecorded={({ recordingId, durationSec }) => {
                setRecordedDurationSec(durationSec);
                onLogSpeaking({
                  id: `weapon-sp-${weapon.id}`,
                  title: `#${weapon.num} ${weapon.phrase}（${weapon.speakingRescue.partTag}）`,
                  sentence: fullSpokenSentence,
                  recordingId,
                  durationSec,
                  status: speakingRating ?? "fluent",
                });
              }}
              onRate={(rating, durationSec) => {
                setSpeakingRating(rating);
                setRecordedDurationSec(durationSec);
                onLogSpeaking({
                  id: `weapon-sp-${weapon.id}`,
                  title: `#${weapon.num} ${weapon.phrase}（${weapon.speakingRescue.partTag}）`,
                  sentence: fullSpokenSentence,
                  recordingId: voiceRecordingId || `weapon-${weapon.id}`,
                  durationSec,
                  status: rating,
                });
              }}
            />

            <Button
              size="lg"
              onClick={() => {
                setSpokeConfirmed(true);
                onLogSpeaking({
                  id: `weapon-sp-${weapon.id}`,
                  title: `#${weapon.num} ${weapon.phrase}（${weapon.speakingRescue.partTag}）`,
                  sentence: fullSpokenSentence,
                  recordingId:
                    recordedDurationSec > 0
                      ? voiceRecordingId || `weapon-${weapon.id}`
                      : undefined,
                  durationSec: recordedDurationSec > 0 ? recordedDurationSec : undefined,
                  status: speakingRating ?? "fluent",
                });
                audioEngine.playSuccessChime();
                setTimeout(() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setStage(4);
                }, 260);
              }}
              className="w-full h-12 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold"
            >
              <CheckCircle2 className="h-4 w-4" />
              {spokeConfirmed
                ? "口语节奏已拿下！"
                : recordedDurationSec > 0
                  ? "已录音检验 ✓ → 最后 5 秒终极验收"
                  : "我跟着顺了一遍 → 最后 5 秒终极验收"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ==================== STAGE 4: 5 秒终极验收 ==================== */}
      {stage === 4 && (
        <Card className="border-stone-200/90 bg-white shadow-xs">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <Badge className="bg-teal-700 text-white hover:bg-teal-700">
              第 5 步 · 5 秒终极验收（确认真正摸透！）
            </Badge>

            <div className="space-y-1.5">
              <p className="text-base sm:text-lg font-bold leading-snug text-slate-900">
                {weapon.bossCheck.scenarioZh}
              </p>
              <p className="text-xs text-slate-500">
                不靠提示，凭刚才听说写三连击的感觉，秒选 1 个最地道的！
              </p>
            </div>

            <div className="grid gap-2.5">
              {bossOptions.map((opt) => {
                const revealed = bossPick !== null;
                const isCorrect = opt === weapon.bossCheck.correctEn;
                const isSelected = bossPick === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={revealed}
                    onClick={() => handleBossPick(opt)}
                    className={`w-full min-h-[54px] rounded-xl border px-4 py-3 text-left transition ${
                      !revealed
                        ? "border-stone-200 bg-white hover:border-teal-500 hover:bg-teal-50/30"
                        : isCorrect
                        ? "border-teal-500 bg-teal-50 text-teal-950"
                        : isSelected
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-stone-50/40 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-bold">{opt}</span>
                      {revealed && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {bossPick !== null && (
              <div className="space-y-3 rounded-2xl border border-emerald-300 bg-emerald-50/75 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 text-[11px]">
                    ✓ 第 {weapon.num} 招已学完
                  </Badge>
                  <span className="text-[11px] font-medium text-emerald-800">
                    已自动收录进武器库 · 排入明天遗忘曲线 · 记入今日打卡单
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-emerald-950">
                  {bossPick === weapon.bossCheck.correctEn
                    ? "🎉 稳稳秒杀！听、写、说三个通道全部打通，这一招彻底长在你脑子里了！"
                    : `哈哈差一点！正确答案是「${weapon.bossCheck.correctEn}」，再点下面听一遍就彻底稳了（已为你排入明天遗忘曲线重点巩固）。`}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => playFreshAudio(weapon.bossCheck.correctEn, 0.9)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    再听一遍标准音
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      onClick={handleCompleteMastery}
                      className="rounded-xl bg-emerald-700 text-white hover:bg-emerald-800"
                    >
                      <Award className="h-4 w-4" />
                      查看本招通关结业单
                    </Button>
                    {!allWeaponsMastered && (
                      <Button
                        variant="outline"
                        onClick={() => switchWeapon(nextWeapon)}
                        className="rounded-xl border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-50"
                      >
                        直接学下一招 (#{nextWeapon.num})
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ==================== STAGE 5: 100% 彻底摸透证书 ==================== */}
      {stage === 5 && (
        <Card className="border-emerald-300 bg-white shadow-xs">
          <CardContent className="space-y-5 p-6 text-center">
            <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Award className="h-7 w-7 text-emerald-700" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                第 {weapon.num} 招 · 已 100% 学完通关
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 pt-1">
                {weapon.phrase}
              </h2>
              <p className="text-sm text-emerald-800 font-medium">
                {weapon.meaningZh}
              </p>
            </div>

            {/* Overall Mastery Progress Bar */}
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-3.5 py-2.5 text-left space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-900">
                  全库「一招吃透」总进度
                </span>
                <span className="font-mono font-bold text-emerald-700">
                  已学完 {masteredWeaponIds.length} / {MASTERY_WEAPONS.length} 招（
                  {totalMasteryPct}%）
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${totalMasteryPct}%` }}
                />
              </div>
              <p className="text-[11px] text-emerald-800/90">
                ✓ 已自动同步至「武器库」、「今日打卡单」与「艾宾浩斯遗忘曲线（明天复测）」。
              </p>
            </div>

            {/* 4-Dimension Mastery Proof */}
            <div className="grid grid-cols-2 gap-2 text-left">
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
                <div className="text-[11px] font-bold text-amber-800">
                  👂 听力已打通 ✓
                </div>
                <div className="mt-0.5 text-[11px] text-slate-600">
                  听懂替换：{weapon.listeningDrill.paraphraseExamEn}
                </div>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
                <div className="text-[11px] font-bold text-indigo-800">
                  ✍️ 写作已通杀 ✓
                </div>
                <div className="mt-0.5 text-[11px] text-slate-600">
                  覆盖 {weapon.writingShells.map((s) => s.topicTag.split("·")[1]?.trim()).join(" / ")}
                </div>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 col-span-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-rose-800">
                    🗣️ 口语救场句 ✓（点一下重听）
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-800 truncate">
                    {fullSpokenSentence}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => playFreshAudio(fullSpokenSentence, 0.92)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {mem?.customSentence && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 text-left text-xs">
                <div className="font-semibold text-teal-900">你亲手造的专属句子：</div>
                <div className="mt-0.5 text-slate-800">{mem.customSentence}</div>
              </div>
            )}

            {restMode ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
                <Coffee className="mx-auto mb-1.5 h-5 w-5 text-amber-600" />
                今天彻底摸透 1 个听说写全通的万能招式，已经赢过盲目刷 100 个记不住的单词了！关掉页面安心休息，明天去「曲线复习」30 秒闪回就能锁进长期记忆。
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 justify-center pt-1">
                {!allWeaponsMastered && (
                  <Button
                    onClick={() => switchWeapon(nextWeapon)}
                    className="bg-teal-700 text-white hover:bg-teal-600"
                  >
                    <Sparkles className="h-4 w-4" />
                    继续下一招未学：第 {nextWeapon.num} 招
                  </Button>
                )}
                {onJumpToReport && (
                  <Button variant="outline" onClick={onJumpToReport}>
                    <ClipboardCheck className="mr-1.5 h-4 w-4 text-emerald-700" />
                    看今日打卡单
                  </Button>
                )}
                {onJumpToReview && (
                  <Button variant="outline" onClick={onJumpToReview}>
                    <Brain className="mr-1.5 h-4 w-4 text-rose-600" />
                    去曲线复习
                  </Button>
                )}
                <Button variant="outline" onClick={onJumpToArsenal}>
                  去武器库回看
                </Button>
                <Button variant="ghost" onClick={() => setRestMode(true)}>
                  今日收工
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
