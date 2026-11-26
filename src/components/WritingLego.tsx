"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  SIMON_ESSAYS,
  type SentenceRole,
  type GoldPhrase,
  type SkillCategory,
} from "@/data/ielts-content";
import {
  WRITING_QUESTION_TYPES,
  WRITING_SENTENCE_DRILLS,
  type WritingQuestionType,
} from "@/data/sentence-drills";
import { speakEnglish } from "@/lib/sound";
import {
  Volume2,
  Lightbulb,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  Dices,
  BookMarked,
  PenLine,
  BookOpen,
  ArrowRight,
  Layers,
} from "lucide-react";
import type { VaultTab } from "./TrophyDialog";
import { GujiabeiStudio } from "./GujiabeiStudio";
import { Task1VisualCard } from "./Task1VisualCard";

interface WritingLegoProps {
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  selectedEssayId: string;
  onSelectEssayId: (id: string) => void;
  writingDrafts: Record<string, string>;
  onSetWritingDraft: (essayId: string, text: string) => void;
  onSaveWritingEntry: (
    essayId: string,
    essayTitle: string,
    taskType: "Task 1" | "Task 2",
    text: string
  ) => void;
  writingHistoryCount: number;
  onOpenVault: (tab: VaultTab) => void;
}

const ROLE_BG: Record<SentenceRole, string> = {
  topic: "bg-indigo-50/90 text-indigo-950 rounded px-1",
  logic: "bg-teal-50/90 text-teal-950 rounded px-1",
  example: "bg-amber-50/90 text-amber-950 rounded px-1",
  contrast: "bg-rose-50/90 text-rose-950 rounded px-1",
  overview: "bg-sky-50/90 text-sky-950 rounded px-1",
};

const LINKERS = [
  "for example",
  "for instance",
  "however",
  "nevertheless",
  "on the one hand",
  "on the other hand",
  "firstly",
  "secondly",
  "as a result",
  "whereas",
  "while",
  "although",
  "overall",
  "once",
];

type TaskFilter = "Task 2" | "Task 1";
type WritingSubMode = "drills" | "gujiabei" | "essays";

export function WritingLego({
  onAddWin,
  selectedEssayId,
  onSelectEssayId,
  writingDrafts,
  onSetWritingDraft,
  onSaveWritingEntry,
  writingHistoryCount,
  onOpenVault,
}: WritingLegoProps) {
  const [subMode, setSubMode] = useState<WritingSubMode>("drills");

  // --- SubMode A: Active Sentence-Making Drills by IELTS Question Type ---
  const [qTypeFilter, setQTypeFilter] = useState<WritingQuestionType | "all">("all");
  const filteredDrills = useMemo(() => {
    if (qTypeFilter === "all") return WRITING_SENTENCE_DRILLS;
    return WRITING_SENTENCE_DRILLS.filter((d) => d.questionType === qTypeFilter);
  }, [qTypeFilter]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [drillSavedId, setDrillSavedId] = useState<string | null>(null);

  const activeDrill = filteredDrills[drillIdx % filteredDrills.length] ?? WRITING_SENTENCE_DRILLS[0];
  const drillDraft = writingDrafts[activeDrill.id] ?? "";

  const drillMatchedChunks = useMemo(() => {
    const lower = drillDraft.toLowerCase();
    return activeDrill.mustUse.filter((chunk) =>
      lower.includes(chunk.toLowerCase().replace(/\.\.\./g, "").trim())
    );
  }, [drillDraft, activeDrill.mustUse]);

  const drillWordCount = useMemo(() => {
    const trimmed = drillDraft.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [drillDraft]);

  const handleSaveDrill = () => {
    if (drillWordCount < 5) return;
    const isTask1 = activeDrill.questionType.startsWith("t1-");
    onSaveWritingEntry(
      activeDrill.id,
      `造句 · ${activeDrill.questionTypeLabel}`,
      isTask1 ? "Task 1" : "Task 2",
      drillDraft
    );
    onAddWin(`主动造句：${activeDrill.questionTypeLabel}`, "writing", drillDraft.slice(0, 48));
    setDrillSavedId(activeDrill.id);
    setShowModel(true);
  };

  const goDrill = (nextIdx: number) => {
    setDrillIdx(nextIdx);
    setShowSkeleton(false);
    setShowModel(false);
    setDrillSavedId(null);
  };

  // --- SubMode B: Full 50 Simon Essays Breakdown ---
  const essay = useMemo(() => {
    return SIMON_ESSAYS.find((e) => e.id === selectedEssayId) ?? SIMON_ESSAYS[3];
  }, [selectedEssayId]);

  const taskFilter: TaskFilter = essay.taskType;
  const filteredEssays = useMemo(
    () => SIMON_ESSAYS.filter((e) => e.taskType === taskFilter),
    [taskFilter]
  );

  const [mobilePane, setMobilePane] = useState<"read" | "write">("read");
  const [showColors, setShowColors] = useState(true);
  const [revealedModelIds, setRevealedModelIds] = useState<
    Record<string, boolean>
  >({});
  const [selectedPhrase, setSelectedPhrase] = useState<GoldPhrase | null>(null);
  const [showSparks, setShowSparks] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const isEssayModelVisible =
    essay.taskType === "Task 1"
      ? Boolean(revealedModelIds[essay.id])
      : revealedModelIds[essay.id] !== false;

  const toggleEssayModel = () => {
    setRevealedModelIds((prev) => ({
      ...prev,
      [essay.id]: !isEssayModelVisible,
    }));
  };

  const draft = writingDrafts[essay.id] ?? "";
  const activePhrase = selectedPhrase ?? essay.goldPhrases[0] ?? null;

  const handleSwitchFilter = (nextType: TaskFilter) => {
    const list = SIMON_ESSAYS.filter((e) => e.taskType === nextType);
    onSelectEssayId(list[0].id);
    setSelectedPhrase(null);
    setSavedNotice(false);
  };

  const handleSelectId = (id: string) => {
    onSelectEssayId(id);
    setSelectedPhrase(null);
    setSavedNotice(false);
  };

  const handleRandom = () => {
    const next =
      filteredEssays[Math.floor(Math.random() * filteredEssays.length)];
    handleSelectId(next.id);
  };

  const wordCount = useMemo(() => {
    const trimmed = draft.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [draft]);

  const detectedSignals = useMemo(() => {
    const lower = draft.toLowerCase();
    const matchedGold = essay.goldPhrases
      .map((g) => g.phrase)
      .filter((p) => lower.includes(p.toLowerCase()));
    const matchedLinkers = LINKERS.filter((l) => lower.includes(l));
    return { matchedGold, matchedLinkers };
  }, [draft, essay.goldPhrases]);

  const insertSnippet = (snippet: string) => {
    const spacer = draft.trim().length > 0 && !draft.endsWith(" ") ? " " : "";
    onSetWritingDraft(essay.id, draft + spacer + snippet);
    setMobilePane("write");
  };

  const handleLogParagraph = () => {
    if (wordCount < 15) return;
    onSaveWritingEntry(essay.id, essay.titleZh, essay.taskType, draft);
    onAddWin(`完成 Simon 微写作（${wordCount} 词）`, "writing", essay.titleZh);
    setSavedNotice(true);
    if (essay.taskType === "Task 1") {
      setRevealedModelIds((prev) => ({ ...prev, [essay.id]: true }));
    }
  };

  const targetWords = essay.taskType === "Task 1" ? 45 : 90;
  const progressPct = Math.min(100, Math.round((wordCount / targetWords) * 100));

  return (
    <div className="space-y-3.5">
      {/* Top Writing Mode Toggle + Vault Button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={subMode === "drills" ? "default" : "outline"}
            onClick={() => setSubMode("drills")}
            className={
              subMode === "drills"
                ? "bg-indigo-600 text-white hover:bg-indigo-500"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <PenLine className="h-3.5 w-3.5" />
            按题型造句 (18)
          </Button>
          <Button
            size="sm"
            variant={subMode === "gujiabei" ? "default" : "outline"}
            onClick={() => setSubMode("gujiabei")}
            className={
              subMode === "gujiabei"
                ? "bg-teal-700 text-white hover:bg-teal-600"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <Layers className="h-3.5 w-3.5" />
            顾家北观点库 (46话题)
          </Button>
          <Button
            size="sm"
            variant={subMode === "essays" ? "default" : "outline"}
            onClick={() => setSubMode("essays")}
            className={
              subMode === "essays"
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "border-stone-200 bg-white text-slate-700"
            }
          >
            <BookOpen className="h-3.5 w-3.5" />
            Simon 50篇
          </Button>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => onOpenVault("writing")}
          className="border-amber-200 bg-amber-50/70 text-amber-900 text-xs hover:bg-amber-100"
        >
          <BookMarked className="h-3.5 w-3.5" />
          回看我的造句/作文 ({writingHistoryCount})
        </Button>
      </div>

      {/* ==================== MODE A: ACTIVE SENTENCE-MAKING BY IELTS QUESTION TYPE ==================== */}
      {subMode === "drills" && (
        <div className="space-y-3">
          {/* 6 Real IELTS Writing Question Types */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            <Button
              size="xs"
              variant={qTypeFilter === "all" ? "default" : "outline"}
              onClick={() => {
                setQTypeFilter("all");
                goDrill(0);
              }}
              className={qTypeFilter === "all" ? "bg-indigo-600 text-white shrink-0" : "shrink-0"}
            >
              全部题型 (18)
            </Button>
            {WRITING_QUESTION_TYPES.map((qt) => (
              <Button
                key={qt.id}
                size="xs"
                variant={qTypeFilter === qt.id ? "default" : "outline"}
                onClick={() => {
                  setQTypeFilter(qt.id);
                  goDrill(0);
                }}
                className={qTypeFilter === qt.id ? "bg-slate-900 text-white shrink-0" : "shrink-0"}
              >
                {qt.short}
              </Button>
            ))}
          </div>

          <Card className="border-stone-200 bg-white">
            <CardHeader className="pb-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge className="bg-indigo-100 text-indigo-900 hover:bg-indigo-100">
                    {activeDrill.questionTypeLabel}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    {(drillIdx % filteredDrills.length) + 1} / {filteredDrills.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() =>
                      goDrill(Math.floor(Math.random() * filteredDrills.length))
                    }
                  >
                    <Dices className="h-3.5 w-3.5" />
                    随机一题
                  </Button>
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => {
                      onSelectEssayId(activeDrill.essayId);
                      setSubMode("essays");
                    }}
                    className="text-indigo-700"
                  >
                    看原范文
                  </Button>
                </div>
              </div>

              <div className="text-xs text-slate-500">
                来源：{activeDrill.simonSource}
              </div>
              <CardTitle className="text-base leading-snug text-slate-900">
                {activeDrill.taskZh}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3.5">
              {/* Target Chunks (click to insert + speak) */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500">建议用上（点击插入）：</span>
                {activeDrill.mustUse.map((chunk) => {
                  const used = drillMatchedChunks.includes(chunk);
                  return (
                    <button
                      key={chunk}
                      type="button"
                      onClick={() => {
                        const spacer =
                          drillDraft.trim().length > 0 && !drillDraft.endsWith(" ")
                            ? " "
                            : "";
                        onSetWritingDraft(activeDrill.id, drillDraft + spacer + chunk);
                        speakEnglish(chunk, { rate: 0.92 });
                      }}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        used
                          ? "border-teal-500 bg-teal-50 text-teal-900"
                          : "border-indigo-200 bg-indigo-50/50 text-indigo-900 hover:bg-indigo-100"
                      }`}
                    >
                      {used && <CheckCircle2 className="h-3 w-3 text-teal-600" />}
                      {chunk}
                    </button>
                  );
                })}
              </div>

              {/* Progressive Hints */}
              <div className="flex flex-wrap gap-2">
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => setShowSkeleton((s) => !s)}
                  className="border-amber-200 bg-amber-50/60 text-amber-900 hover:bg-amber-100"
                >
                  <Lightbulb className="h-3 w-3" />
                  {showSkeleton ? "隐藏半句骨架" : "卡住了？看半句骨架"}
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => setShowModel((m) => !m)}
                >
                  {showModel ? "隐藏考官原句" : "偷看 Simon 9分原句"}
                </Button>
              </div>

              {showSkeleton && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
                  <span className="font-mono">{activeDrill.skeleton}</span>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => onSetWritingDraft(activeDrill.id, activeDrill.skeleton)}
                    className="bg-white border-amber-300 text-amber-900 shrink-0"
                  >
                    套进输入框填空
                  </Button>
                </div>
              )}

              {/* Active Sentence Input */}
              <Textarea
                value={drillDraft}
                onChange={(e) => {
                  onSetWritingDraft(activeDrill.id, e.target.value);
                  if (drillSavedId) setDrillSavedId(null);
                }}
                placeholder="试着用你自己的话造 1 句英文（草稿自动保存，哪怕写得不完美也没关系！）"
                className="min-h-[104px] resize-y border-stone-300 bg-stone-50/50 text-base sm:text-sm leading-relaxed focus-visible:ring-indigo-500/30"
              />

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-500">
                  已写 <strong className="text-slate-800">{drillWordCount}</strong> 词 ·
                  已命中必用词{" "}
                  <strong className="text-teal-700">
                    {drillMatchedChunks.length}/{activeDrill.mustUse.length}
                  </strong>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveDrill}
                    disabled={drillWordCount < 5}
                    className="bg-teal-700 text-white hover:bg-teal-600 disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {drillSavedId === activeDrill.id
                      ? "已记入今日作文打卡！"
                      : "提交对比 & 记入今日作文打卡"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => goDrill((drillIdx + 1) % filteredDrills.length)}
                  >
                    下一句
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Side-by-side Simon Band 9 Model Comparison */}
              {showModel && (
                <div className="space-y-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-950">
                      考官 Simon 9 分参考句（对照看看你的语序与用词）：
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(activeDrill.simonModel, { rate: 0.92 })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      听发音
                    </button>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-slate-900">
                    {activeDrill.simonModel}
                  </p>
                  <p className="text-xs text-indigo-900/90">
                    💡 提分要点：{activeDrill.tipZh}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* ==================== MODE B: GU JIABEI 46-TOPIC ABC IDEA BANK ==================== */}
      {subMode === "gujiabei" && (
        <GujiabeiStudio
          writingDrafts={writingDrafts}
          onSetWritingDraft={onSetWritingDraft}
          onSaveWritingEntry={onSaveWritingEntry}
          onAddWin={onAddWin}
        />
      )}

      {/* ==================== MODE C: FULL 50 SIMON ESSAYS BREAKDOWN ==================== */}
      {subMode === "essays" && (
        <div className="space-y-3.5">
          {/* Compact 50-Essay Selector Bar */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5 text-xs shrink-0">
              <button
                type="button"
                onClick={() => handleSwitchFilter("Task 2")}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  taskFilter === "Task 2"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                大作文 28篇
              </button>
              <button
                type="button"
                onClick={() => handleSwitchFilter("Task 1")}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  taskFilter === "Task 1"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                小作文 22篇
              </button>
            </div>

            <select
              value={essay.id}
              onChange={(e) => handleSelectId(e.target.value)}
              aria-label="选择 Simon 范文"
              className="flex-1 min-w-[200px] rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-base sm:text-xs font-medium text-slate-800 outline-none focus:border-indigo-600"
            >
              {filteredEssays.map((item) => (
                <option key={item.id} value={item.id}>
                  {writingDrafts[item.id]?.trim() ? "📝 " : ""}[{item.category}] {item.titleZh}
                </option>
              ))}
            </select>

            <Button
              size="sm"
              variant="outline"
              onClick={handleRandom}
              className="border-stone-200 bg-white text-xs shrink-0"
            >
              <Dices className="h-3.5 w-3.5" />
              随机一篇
            </Button>
          </div>

          {/* Mobile Read/Write Switcher */}
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobilePane("read")}
              className={`rounded-lg py-1.5 text-xs font-medium transition ${
                mobilePane === "read" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              {essay.taskType === "Task 1" ? "1. 看原题图表 & 范文" : "1. 看 Simon 范文"}
            </button>
            <button
              type="button"
              onClick={() => setMobilePane("write")}
              className={`rounded-lg py-1.5 text-xs font-medium transition ${
                mobilePane === "write" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              2. 写 1 段 ({wordCount}词)
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
            {/* Left: Simon Essay Breakdown */}
            <Card
              className={`border-stone-200 bg-white ${
                mobilePane === "read" ? "block" : "hidden lg:block"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-indigo-100 text-indigo-900 hover:bg-indigo-100">
                    {essay.sourceLabel} · {essay.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    {essay.taskType === "Task 1" && (
                      <Button size="xs" variant="outline" onClick={toggleEssayModel}>
                        {isEssayModelVisible ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                        {isEssayModelVisible ? "藏起范文" : "对照范文"}
                      </Button>
                    )}
                    {isEssayModelVisible && (
                      <Button size="xs" variant="ghost" onClick={() => setShowColors((c) => !c)}>
                        {showColors ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {showColors ? "纯文本" : "积木着色"}
                      </Button>
                    )}
                  </div>
                </div>
                <CardTitle className="pt-1 text-base text-slate-900">{essay.titleZh}</CardTitle>
                <p className="text-xs text-slate-500 leading-relaxed">{essay.promptEn}</p>
              </CardHeader>

              <CardContent className="space-y-3">
                {essay.taskType === "Task 1" && (
                  <Task1VisualCard essayId={essay.id} />
                )}

                {!isEssayModelVisible ? (
                  <div className="rounded-xl border border-dashed border-teal-300 bg-teal-50/50 p-4 text-center space-y-2.5">
                    <p className="text-xs leading-relaxed text-teal-950">
                      先看上面的原题图表，在右侧写出你自己的{" "}
                      <strong>Overview 总述或关键对比句</strong>
                      （提交打卡后会自动展开 Simon 9 分范文供你对照）。
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={toggleEssayModel}
                      className="border-teal-300 bg-white text-teal-900 hover:bg-teal-50"
                    >
                      <Eye className="mr-1.5 h-3.5 w-3.5" />
                      想好思路了，直接展开对照 Simon 9分范文
                    </Button>
                  </div>
                ) : (
                  <>
                    {showColors && (
                      <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <i className="h-2 w-2 rounded-full bg-indigo-400" />
                          立场
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <i className="h-2 w-2 rounded-full bg-teal-400" />
                          逻辑
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <i className="h-2 w-2 rounded-full bg-amber-400" />
                          举例
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <i className="h-2 w-2 rounded-full bg-rose-400" />
                          转折
                        </span>
                      </div>
                    )}

                    <div className="space-y-2.5">
                      {essay.paragraphs.map((para) => (
                        <div
                          key={para.heading}
                          className="rounded-xl border border-stone-200 bg-stone-50/40 p-3"
                        >
                          <div className="mb-1 flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-slate-500">
                              {para.heading}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                speakEnglish(para.segments.map((s) => s.text).join(" "), { rate: 0.95 })
                              }
                              className="text-slate-400 hover:text-indigo-700"
                              title="朗读段落"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-sm leading-relaxed text-slate-800">
                            {para.segments.map((seg, sIdx) => (
                              <span key={sIdx} className={showColors ? ROLE_BG[seg.role] : ""}>
                                {seg.text}
                              </span>
                            ))}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Gold Phrases */}
                    <div className="space-y-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {essay.goldPhrases.map((gp) => (
                          <button
                            key={gp.phrase}
                            type="button"
                            onClick={() => {
                              setSelectedPhrase(gp);
                              speakEnglish(gp.phrase, { rate: 0.95 });
                            }}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                              activePhrase?.phrase === gp.phrase
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-stone-200 bg-white text-slate-800 hover:border-indigo-400"
                            }`}
                          >
                            {gp.phrase}
                          </button>
                        ))}
                      </div>

                      {activePhrase && (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-3 py-2 text-xs">
                          <div className="text-indigo-950">
                            <strong>{activePhrase.zh}</strong> · {activePhrase.tip}
                          </div>
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => insertSnippet(activePhrase.phrase)}
                            className="shrink-0 border-indigo-300 bg-white text-indigo-900"
                          >
                            + 用进草稿
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Right: Micro Writing */}
            <Card
              className={`border-stone-200 bg-white flex-col ${
                mobilePane === "write" ? "flex" : "hidden lg:flex"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    {essay.taskType === "Task 1"
                      ? "写 1 句总述就够（15词打卡）"
                      : "写 1–3 句练手感（15词打卡）"}
                  </CardTitle>
                  <span className="font-mono text-xs font-semibold text-teal-700">
                    {wordCount} 词
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 pt-1">
                  {essay.microPrompt}
                </p>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col space-y-3">
                <Progress value={progressPct} className="h-1.5" />

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      insertSnippet(
                        essay.taskType === "Task 1"
                          ? "Overall, it is clear that ... while ..."
                          : "While some argue that ..., I believe that ... because ..."
                      )
                    }
                    className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-medium text-indigo-900 hover:bg-indigo-100 transition"
                  >
                    + 套用开头骨架
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertSnippet("For example, ... As a result, ...")
                    }
                    className="rounded-lg border border-teal-200 bg-teal-50/70 px-2.5 py-1 text-[11px] font-medium text-teal-900 hover:bg-teal-100 transition"
                  >
                    + 接例子和结果
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSparks((s) => !s)}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50/60 px-2.5 py-1 text-[11px] font-medium text-amber-800 hover:bg-amber-100 transition"
                  >
                    <Lightbulb className="h-3 w-3" />
                    {showSparks ? "收起思路" : "借点思路"}
                  </button>
                </div>

                {showSparks && (
                  <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-950">
                    {essay.argumentSparks.map((sp) => (
                      <li key={sp}>• {sp}</li>
                    ))}
                  </ul>
                )}

                <Textarea
                  value={draft}
                  onChange={(e) => {
                    onSetWritingDraft(essay.id, e.target.value);
                    if (savedNotice) setSavedNotice(false);
                  }}
                  placeholder="草稿会自动保存在本地，放心写！点上方骨架可直接开头..."
                  className="min-h-[200px] flex-1 resize-y border-stone-300 bg-stone-50/40 text-base sm:text-sm leading-relaxed focus-visible:ring-teal-600/30"
                />

                {(detectedSignals.matchedGold.length > 0 ||
                  detectedSignals.matchedLinkers.length > 0) && (
                  <div className="flex flex-wrap gap-1.5">
                    {detectedSignals.matchedGold.map((g) => (
                      <Badge key={g} className="bg-indigo-100 text-indigo-900">
                        <Sparkles className="mr-1 h-3 w-3" />
                        {g}
                      </Badge>
                    ))}
                    {detectedSignals.matchedLinkers.map((l) => (
                      <Badge key={l} className="bg-teal-100 text-teal-900">
                        {l}
                      </Badge>
                    ))}
                  </div>
                )}

                <Button
                  onClick={handleLogParagraph}
                  disabled={wordCount < 15}
                  className="w-full bg-teal-700 text-white hover:bg-teal-600 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {savedNotice ? "已保存并记入记忆本！" : "写完本段 · 永久保存并打卡"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
