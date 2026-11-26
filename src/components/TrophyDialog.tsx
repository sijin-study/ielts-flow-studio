"use client";

import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type {
  FlowWin,
  SavedWritingEntry,
  ListeningMemory,
} from "@/lib/use-flow-store";
import {
  PARAPHRASE_ROUNDS,
  DISTRACTOR_TRAP_ITEMS,
  LISTENING_SPOT_ITEMS,
  type SkillCategory,
  type ParaphrasePair,
} from "@/data/ielts-content";
import { speakEnglish } from "@/lib/sound";
import {
  BookMarked,
  Plus,
  Trash2,
  Sparkles,
  Volume2,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

export type VaultTab = "words" | "writing" | "listening" | "wins";

interface TrophyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeVaultTab: VaultTab;
  onChangeVaultTab: (tab: VaultTab) => void;
  todayWins: FlowWin[];
  allWins: FlowWin[];
  streakDays: number;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  onRemoveWin: (id: string) => void;
  customPairs: ParaphrasePair[];
  seenPairIds: string[];
  masteredPairIds: string[];
  reviewPairIds: string[];
  onToggleMastered: (id: string, forceMastered?: boolean) => void;
  writingHistory: SavedWritingEntry[];
  onRemoveWritingEntry: (id: string) => void;
  onJumpToEssay: (essayId: string) => void;
  listeningMemory: ListeningMemory;
}

const CAT_LABELS: Record<SkillCategory, { label: string; style: string }> = {
  listening: { label: "听力", style: "bg-amber-100 text-amber-900" },
  writing: { label: "写作", style: "bg-indigo-100 text-indigo-900" },
  speaking: { label: "口语", style: "bg-rose-100 text-rose-900" },
  paraphrase: { label: "替换词", style: "bg-teal-100 text-teal-900" },
  ritual: { label: "专注仪式", style: "bg-stone-200 text-stone-800" },
};

const QUICK_WINS: { title: string; category: SkillCategory }[] = [
  { title: "剑雅官网完成 1 篇阅读 + 抓到同义替换", category: "paraphrase" },
  { title: "剑雅官网精听 1 个听力 Part", category: "listening" },
  { title: "针对卡壳题型听了 15 分钟网课片段", category: "ritual" },
  { title: "通读 1 篇 Simon 小作文并摘抄句式", category: "writing" },
];

export function TrophyDialog({
  open,
  onOpenChange,
  activeVaultTab,
  onChangeVaultTab,
  todayWins,
  allWins,
  streakDays,
  onAddWin,
  onRemoveWin,
  customPairs,
  seenPairIds,
  masteredPairIds,
  reviewPairIds,
  onToggleMastered,
  writingHistory,
  onRemoveWritingEntry,
  onJumpToEssay,
  listeningMemory,
}: TrophyDialogProps) {
  const [customTitle, setCustomTitle] = useState("");
  const [customCat, setCustomCat] = useState<SkillCategory>("listening");
  const [wordFilter, setWordFilter] = useState<"review" | "seen" | "mastered" | "custom">("seen");

  const allPairs = useMemo(
    () => [...customPairs, ...PARAPHRASE_ROUNDS.flatMap((r) => r.pairs)],
    [customPairs]
  );

  const filteredWords = useMemo(() => {
    if (wordFilter === "review") {
      return allPairs.filter((p) => reviewPairIds.includes(p.id));
    }
    if (wordFilter === "mastered") {
      return allPairs.filter((p) => masteredPairIds.includes(p.id));
    }
    if (wordFilter === "custom") {
      return customPairs;
    }
    const activeSet = new Set([
      ...seenPairIds,
      ...masteredPairIds,
      ...reviewPairIds,
      ...customPairs.map((c) => c.id),
    ]);
    return allPairs.filter((p) => activeSet.has(p.id));
  }, [wordFilter, allPairs, reviewPairIds, masteredPairIds, customPairs, seenPairIds]);

  const missedTraps = useMemo(
    () => DISTRACTOR_TRAP_ITEMS.filter((t) => listeningMemory.missedIds.includes(t.id)),
    [listeningMemory.missedIds]
  );
  const missedSpots = useMemo(
    () => LISTENING_SPOT_ITEMS.filter((s) => listeningMemory.missedIds.includes(s.id)),
    [listeningMemory.missedIds]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = customTitle.trim();
    if (!t) return;
    onAddWin(t, customCat);
    setCustomTitle("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[86vh] overflow-y-auto bg-[#faf8f5]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-amber-600" />
            <DialogTitle>我的记忆与回看本</DialogTitle>
          </div>
          <DialogDescription className="text-xs">
            学过的词、写过的句子、踩过的听力坑都会自动存在本地，随时回来翻看。
            {streakDays > 0 ? `（已连续学习 ${streakDays} 天）` : ""}
          </DialogDescription>
        </DialogHeader>

        {/* 4 Vault Tabs */}
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-stone-200/70 p-1 text-xs">
          {[
            { id: "words" as const, label: `词汇 (${seenPairIds.length + customPairs.length})` },
            { id: "writing" as const, label: `作文 (${writingHistory.length})` },
            { id: "listening" as const, label: `错题 (${missedTraps.length + missedSpots.length})` },
            { id: "wins" as const, label: `打卡 (${todayWins.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeVaultTab(tab.id)}
              className={`rounded-lg py-1.5 font-medium transition ${
                activeVaultTab === tab.id
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ==================== TAB 1: WORDS MEMORY ==================== */}
        {activeVaultTab === "words" && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "seen" as const, label: "学过的词" },
                { id: "review" as const, label: `待复习 (${reviewPairIds.length})` },
                { id: "mastered" as const, label: `已拿捏 (${masteredPairIds.length})` },
                { id: "custom" as const, label: `777自建 (${customPairs.length})` },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setWordFilter(f.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                    wordFilter === f.id
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 bg-white/70 p-6 text-center text-xs text-slate-500">
                这里还是空的！去【玩着记词】走一遍 4 词小故事或点“存777新词”，学过的词会自动收进这里。
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {filteredWords.map((pair) => {
                  const isMastered = masteredPairIds.includes(pair.id);
                  return (
                    <div
                      key={pair.id}
                      className="rounded-xl border border-stone-200 bg-white p-3 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => speakEnglish(pair.academic, { rate: 0.92 })}
                          className="text-left group"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold text-slate-900 group-hover:text-teal-700">
                              {pair.academic}
                            </span>
                            <Volume2 className="h-3.5 w-3.5 text-slate-400 group-hover:text-teal-700" />
                            <span className="text-xs font-medium text-teal-800">{pair.zh}</span>
                          </div>
                          <div className="text-[11px] text-slate-500">
                            替换：{pair.plain}
                          </div>
                        </button>

                        <Button
                          size="xs"
                          variant={isMastered ? "default" : "outline"}
                          onClick={() => onToggleMastered(pair.id)}
                          className={
                            isMastered
                              ? "bg-teal-700 text-white hover:bg-teal-600 shrink-0"
                              : "shrink-0"
                          }
                        >
                          {isMastered ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" />
                              已拿捏
                            </>
                          ) : (
                            <>
                              <RotateCcw className="h-3 w-3" />
                              标拿捏
                            </>
                          )}
                        </Button>
                      </div>
                      <p className="rounded-lg bg-amber-50/80 px-2.5 py-1.5 text-[11px] text-amber-950">
                        💡 {pair.memoryHook ?? pair.usageTip}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: WRITING HISTORY ==================== */}
        {activeVaultTab === "writing" && (
          <div className="space-y-2.5">
            {writingHistory.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 bg-white/70 p-6 text-center text-xs text-slate-500">
                还没有保存的作文段落！在【Simon 写作】输入内容会自动保存草稿，点「写完本段 · 保存」就会永久归档在这里随时回看。
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {writingHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-stone-200 bg-white p-3.5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Badge className="bg-indigo-100 text-indigo-900 hover:bg-indigo-100 text-[10px]">
                            {entry.taskType}
                          </Badge>
                          <span className="text-xs font-semibold text-slate-900">
                            {entry.essayTitle}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {entry.wordCount} 词 ·{" "}
                          {new Date(entry.updatedAt).toLocaleDateString("zh-CN", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => {
                            onJumpToEssay(entry.essayId);
                            onOpenChange(false);
                          }}
                        >
                          继续改
                          <ArrowUpRight className="h-3 w-3" />
                        </Button>
                        <button
                          type="button"
                          onClick={() => onRemoveWritingEntry(entry.id)}
                          className="p-1 text-slate-400 hover:text-rose-500"
                          title="删除"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="rounded-lg bg-stone-50 p-2.5 text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
                      {entry.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: LISTENING MISTAKES ==================== */}
        {activeVaultTab === "listening" && (
          <div className="space-y-2.5">
            <div className="text-xs text-slate-500">
              已攻克 {listeningMemory.masteredIds.length} 题 · 待复习错题{" "}
              {missedTraps.length + missedSpots.length} 题
            </div>

            {missedTraps.length === 0 && missedSpots.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 bg-white/70 p-6 text-center text-xs text-slate-500">
                暂时没有未攻克的听力错题！在【排雷】或【盲听】答错的题会自动收进这里，下次答对后自动移出。
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {missedTraps.map((trap) => (
                  <div
                    key={trap.id}
                    className="rounded-xl border border-amber-200 bg-white p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge className="bg-amber-100 text-amber-900 text-[10px]">
                        排雷 · {trap.tag}
                      </Badge>
                      <button
                        type="button"
                        onClick={() => speakEnglish(trap.audioText, { rate: 0.92 })}
                        className="inline-flex items-center gap-1 text-xs text-amber-700 hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        重听
                      </button>
                    </div>
                    <div className="text-xs font-medium text-slate-900">{trap.question}</div>
                    <div className="text-[11px] text-teal-800">
                      正解：{trap.options.find((o) => o.isCorrect)?.label} · {trap.trapAnalysis}
                    </div>
                  </div>
                ))}

                {missedSpots.map((spot) => (
                  <div
                    key={spot.id}
                    className="rounded-xl border border-stone-200 bg-white p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[10px]">
                        盲听 · {spot.partTag}
                      </Badge>
                      <button
                        type="button"
                        onClick={() => speakEnglish(spot.audioText, { rate: 0.92 })}
                        className="inline-flex items-center gap-1 text-xs text-slate-700 hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        重听
                      </button>
                    </div>
                    <div className="text-xs text-slate-700">
                      {spot.promptBefore} <strong className="text-teal-800">{spot.answer}</strong>{" "}
                      {spot.promptAfter}
                    </div>
                    <div className="text-[11px] text-slate-500">{spot.chineseMeaning}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: TODAY'S WINS ==================== */}
        {activeVaultTab === "wins" && (
          <div className="space-y-3">
            <div className="space-y-2 rounded-xl border border-stone-200 bg-white p-3">
              <div className="text-xs font-semibold text-slate-700">
                在剑雅官网 / 网课刚学完？一键记一笔：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_WINS.map((qw) => (
                  <button
                    key={qw.title}
                    type="button"
                    onClick={() => onAddWin(qw.title, qw.category)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-teal-400 hover:bg-teal-50/50 transition"
                  >
                    <Plus className="h-3 w-3 text-teal-700" />
                    {qw.title}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-2 flex flex-wrap sm:flex-nowrap gap-2 pt-2 border-t border-stone-100"
              >
                <select
                  value={customCat}
                  onChange={(e) => setCustomCat(e.target.value as SkillCategory)}
                  className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1.5 text-base sm:text-xs text-slate-700"
                >
                  <option value="listening">听力</option>
                  <option value="writing">写作</option>
                  <option value="speaking">口语</option>
                  <option value="paraphrase">替换词</option>
                  <option value="ritual">专注</option>
                </select>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="比如：今天听懂了一段超快连读..."
                  className="flex-1 min-w-[160px] rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-base sm:text-xs outline-none focus:border-teal-600"
                />
                <Button type="submit" size="sm" className="bg-teal-700 text-white hover:bg-teal-600">
                  记一笔
                </Button>
              </form>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                今日打卡（累计 {allWins.length} 项）
              </div>
              {todayWins.length === 0 ? (
                <div className="rounded-xl border border-dashed border-stone-300 bg-white/60 p-5 text-center text-xs text-slate-500">
                  <Sparkles className="mx-auto mb-1.5 h-5 w-5 text-amber-500" />
                  今天还没有记录！去玩 1 局【玩着记词】或写 1 句话就会自动点亮。
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {todayWins.map((w) => {
                    const meta = CAT_LABELS[w.category];
                    return (
                      <div
                        key={w.id}
                        className="flex items-start justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2.5"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <Badge className={`${meta.style} text-[10px] hover:${meta.style}`}>
                              {meta.label}
                            </Badge>
                            <span className="text-xs font-medium text-slate-900">
                              {w.title}
                            </span>
                          </div>
                          {w.note && (
                            <p className="text-[11px] text-slate-500 pl-1">{w.note}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveWin(w.id)}
                          className="text-slate-400 hover:text-rose-500 p-1"
                          title="删除"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
