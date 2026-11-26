"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  GUJIABEI_CATEGORIES,
  GUJIABEI_TOPICS,
  type GujiabeiIdea,
  type GujiabeiTopic,
} from "@/data/gujiabei-ideas";
import type { SkillCategory } from "@/data/ielts-content";
import { speakEnglish, stopSpeaking } from "@/lib/sound";
import {
  Volume2,
  Dices,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Search,
  Sparkles,
} from "lucide-react";

interface GujiabeiStudioProps {
  writingDrafts: Record<string, string>;
  onSetWritingDraft: (id: string, text: string) => void;
  onSaveWritingEntry: (
    id: string,
    title: string,
    taskType: "Task 1" | "Task 2",
    text: string
  ) => void;
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
}

interface FlatIdeaItem {
  topic: GujiabeiTopic;
  idea: GujiabeiIdea;
}

function stripZhHint(chip: string): string {
  return chip.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
}

export function GujiabeiStudio({
  writingDrafts,
  onSetWritingDraft,
  onSaveWritingEntry,
  onAddWin,
}: GujiabeiStudioProps) {
  const [category, setCategory] = useState<string>("全部");
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GUJIABEI_TOPICS[25]?.id ?? GUJIABEI_TOPICS[0].id); // Default to #26 快乐/压力/工作
  const [searchQuery, setSearchQuery] = useState("");
  const [ideaIdx, setIdeaIdx] = useState(0);
  const [showSample, setShowSample] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const filteredTopics = useMemo(() => {
    if (category === "全部") return GUJIABEI_TOPICS;
    return GUJIABEI_TOPICS.filter((t) => t.category === category);
  }, [category]);

  const activeTopic = useMemo(() => {
    return (
      filteredTopics.find((t) => t.id === selectedTopicId) ?? filteredTopics[0]
    );
  }, [filteredTopics, selectedTopicId]);

  // If user types a keyword in search, search across ALL 46 topics / 458 ideas!
  const searchResults = useMemo<FlatIdeaItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: FlatIdeaItem[] = [];
    for (const topic of GUJIABEI_TOPICS) {
      for (const idea of topic.ideas) {
        const hay = `${topic.category} ${topic.title} ${idea.section} ${idea.titleZh} ${idea.logicLines.join(" ")} ${idea.vocabChips.join(" ")}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({ topic, idea });
        }
      }
    }
    return results;
  }, [searchQuery]);

  const isSearching = searchQuery.trim().length > 0;
  const activeList: FlatIdeaItem[] = useMemo(() => {
    if (isSearching) return searchResults;
    return activeTopic.ideas.map((idea) => ({ topic: activeTopic, idea }));
  }, [isSearching, searchResults, activeTopic]);

  const safeIdx = activeList.length > 0 ? ideaIdx % activeList.length : 0;
  const current = activeList[safeIdx] ?? null;

  const draft = current ? (writingDrafts[current.idea.id] ?? "") : "";
  const wordCount = useMemo(() => {
    const t = draft.trim();
    return t ? t.split(/\s+/).length : 0;
  }, [draft]);

  const matchedChips = useMemo(() => {
    if (!current) return [];
    const lower = draft.toLowerCase();
    return current.idea.vocabChips.filter((chip) => {
      const en = stripZhHint(chip).toLowerCase();
      return en.length >= 3 && lower.includes(en);
    });
  }, [current, draft]);

  const goIdea = (nextIdx: number) => {
    stopSpeaking();
    setIdeaIdx(nextIdx);
    setShowSample(false);
    setSavedId(null);
  };

  const handleRandomIdea = () => {
    stopSpeaking();
    const pool = filteredTopics;
    const pickedTopic = pool[Math.floor(Math.random() * pool.length)];
    if (!pickedTopic) return;
    setSearchQuery("");
    setSelectedTopicId(pickedTopic.id);
    setIdeaIdx(Math.floor(Math.random() * Math.max(1, pickedTopic.ideas.length)));
    setShowSample(false);
    setSavedId(null);
  };

  const handleInsertChip = (chip: string) => {
    if (!current) return;
    const en = stripZhHint(chip);
    speakEnglish(en, { rate: 0.92 });
    const spacer = draft.trim().length > 0 && !draft.endsWith(" ") ? " " : "";
    onSetWritingDraft(current.idea.id, draft + spacer + en);
  };

  const handleSaveSentence = () => {
    if (!current || wordCount < 5) return;
    onSaveWritingEntry(
      current.idea.id,
      `顾家北 · 话题${current.topic.num} ${current.topic.title}`,
      "Task 2",
      draft
    );
    onAddWin(
      `顾家北 ABC 造句（话题 ${current.topic.num}）`,
      "writing",
      current.idea.titleZh.slice(0, 42)
    );
    setSavedId(current.idea.id);
    setShowSample(true);
  };

  return (
    <div className="space-y-3">
      {/* Category Pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
        {GUJIABEI_CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="xs"
            variant={category === cat ? "default" : "outline"}
            onClick={() => {
              setCategory(cat);
              setSearchQuery("");
              goIdea(0);
            }}
            className={
              category === cat ? "bg-indigo-600 text-white shrink-0" : "shrink-0"
            }
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Topic Selector + Search + Random */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={activeTopic.id}
          onChange={(e) => {
            setSearchQuery("");
            setSelectedTopicId(e.target.value);
            goIdea(0);
          }}
          aria-label="选择顾家北写作话题"
          className="flex-1 min-w-[200px] rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-base sm:text-xs font-medium text-slate-800 outline-none focus:border-indigo-600"
        >
          {filteredTopics.map((t) => (
            <option key={t.id} value={t.id}>
              话题 {t.num} · [{t.category}] {t.title}（{t.ideas.length}条）
            </option>
          ))}
        </select>

        <div className="relative flex-1 sm:flex-none sm:w-48">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              goIdea(0);
            }}
            placeholder="搜关键词 (如压力/环保)"
            className="w-full rounded-lg border border-stone-200 bg-white pl-8 pr-2.5 py-1.5 text-base sm:text-xs outline-none focus:border-indigo-600"
          />
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={handleRandomIdea}
          className="border-stone-200 bg-white text-xs shrink-0"
        >
          <Dices className="h-3.5 w-3.5" />
          随机 1 条
        </Button>
      </div>

      {/* Empty Search State */}
      {!current ? (
        <Card className="border-stone-200 bg-white">
          <CardContent className="p-6 text-center text-xs text-slate-500">
            没有找到包含「{searchQuery}」的观点，换个词试试（例如：职场、科技、环保、犯罪、教育）。
          </CardContent>
        </Card>
      ) : (
        <Card className="border-stone-200 bg-white">
          <CardHeader className="pb-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge className="bg-indigo-100 text-indigo-900 hover:bg-indigo-100">
                  话题 {current.topic.num} · {current.topic.category}
                </Badge>
                <span className="text-xs font-medium text-slate-600">
                  {current.idea.section}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs text-slate-500">
                  {safeIdx + 1} / {activeList.length}
                </span>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() =>
                    goIdea((safeIdx - 1 + activeList.length) % activeList.length)
                  }
                  aria-label="上一条观点"
                >
                  <ArrowLeft className="h-3 w-3" />
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => goIdea((safeIdx + 1) % activeList.length)}
                  aria-label="下一条观点"
                >
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <CardTitle className="text-base leading-snug text-slate-900">
              {current.idea.titleZh}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3.5">
            {/* ABC Logic Chain Lines */}
            {current.idea.logicLines.length > 0 && (
              <div className="space-y-1.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                {current.idea.logicLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}

            {/* Clickable High-Scoring Vocab Chips */}
            {current.idea.vocabChips.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-xs text-slate-500">
                  顾家北高频词块（点一下听发音 + 自动插进下方造句）：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {current.idea.vocabChips.map((chip) => {
                    const used = matchedChips.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleInsertChip(chip)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                          used
                            ? "border-teal-500 bg-teal-50 text-teal-900"
                            : "border-indigo-200 bg-indigo-50/40 text-indigo-950 hover:bg-indigo-100/70"
                        }`}
                      >
                        {used ? (
                          <CheckCircle2 className="h-3 w-3 text-teal-600 shrink-0" />
                        ) : (
                          <Volume2 className="h-3 w-3 text-indigo-400 shrink-0" />
                        )}
                        <span>{chip}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Active Sentence-Making Box */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">
                  主动造句：照着上面 ABC 逻辑，挑 2 个词块写 1–2 句英文
                </span>
                <span className="font-mono text-teal-700">
                  {wordCount} 词
                  {matchedChips.length > 0 ? ` · 用上 ${matchedChips.length} 词块` : ""}
                </span>
              </div>

              <Textarea
                value={draft}
                onChange={(e) => {
                  onSetWritingDraft(current.idea.id, e.target.value);
                  if (savedId) setSavedId(null);
                }}
                placeholder="试着用上面的词块把这条观点翻译成 1–2 句英文（自动保存草稿）..."
                className="min-h-[96px] resize-y border-stone-300 bg-stone-50/40 text-base sm:text-sm leading-relaxed focus-visible:ring-indigo-500/30"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowSample((s) => !s)}
                >
                  {showSample ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      收起英文示范
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      对照顾家北原段
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveSentence}
                    disabled={wordCount < 5}
                    className="bg-teal-700 text-white hover:bg-teal-600 disabled:opacity-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {savedId === current.idea.id ? "已记入今日作文打卡！" : "存进记忆本 & 作文打卡"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => goIdea((safeIdx + 1) % activeList.length)}
                  >
                    下一条
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Gu Jiabei English Model Paragraph */}
            {showSample && current.idea.sampleEn && (
              <div className="space-y-2 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-indigo-950">
                    顾家北地道英文示范段落：
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(current.idea.sampleEn, { rate: 0.94 })}
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    朗读全段
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-900">
                  {current.idea.sampleEn}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
