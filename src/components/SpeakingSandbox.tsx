"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SPEAKING_TOPICS, type SkillCategory } from "@/data/ielts-content";
import { speakEnglish, stopSpeaking } from "@/lib/sound";
import type { SpeakingTopicMemory } from "@/lib/use-flow-store";
import type { DailySpeakingItem } from "@/lib/daily-log";
import { VoiceRecorderWidget, type SpeakingSelfRating } from "./VoiceRecorderWidget";
import {
  Volume2,
  Timer,
  CheckCircle2,
  Dices,
} from "lucide-react";

interface SpeakingSandboxProps {
  onAddWin: (title: string, category: SkillCategory, note?: string) => void;
  speakingMemory: Record<string, SpeakingTopicMemory>;
  onSetSpeakingNote: (topicId: string, note: string) => void;
  onRecordSpeakingPractice: (topicId: string) => void;
  onLogSpeaking?: (item: Omit<DailySpeakingItem, "updatedAt">) => void;
}

export function SpeakingSandbox({
  onAddWin,
  speakingMemory,
  onSetSpeakingNote,
  onRecordSpeakingPractice,
  onLogSpeaking,
}: SpeakingSandboxProps) {
  const [topicIdx, setTopicIdx] = useState(0);
  const [viewLevel, setViewLevel] = useState<"7.5" | "5.5">("7.5");
  const [timerSec, setTimerSec] = useState<number | null>(null);
  const [rating, setRating] = useState<SpeakingSelfRating | undefined>(undefined);
  const [recordedSec, setRecordedSec] = useState<number>(0);
  const [logged, setLogged] = useState(false);

  const topic = SPEAKING_TOPICS[topicIdx];

  const timerRunning = timerSec !== null;
  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setTimerSec((s) => (s === null || s <= 1 ? null : s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSelectTopic = (idx: number) => {
    stopSpeaking();
    setTopicIdx(idx);
    setLogged(false);
    setRating(undefined);
    setRecordedSec(0);
  };

  const handleRandom = () => {
    const next = Math.floor(Math.random() * SPEAKING_TOPICS.length);
    handleSelectTopic(next === topicIdx ? (topicIdx + 1) % SPEAKING_TOPICS.length : next);
  };

  return (
    <div className="space-y-3.5">
      {/* Compact 12-Topic Selector */}
      <div className="flex items-center gap-2">
        <select
          value={topicIdx}
          onChange={(e) => handleSelectTopic(Number(e.target.value))}
          aria-label="选择口语话题"
          className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-base sm:text-xs font-medium text-slate-800 outline-none focus:border-rose-500"
        >
          {SPEAKING_TOPICS.map((item, idx) => {
            const mem = speakingMemory[item.id];
            const mark = mem?.practiceCount ? `✓${mem.practiceCount}次 ` : "";
            return (
              <option key={item.id} value={idx}>
                {mark}{idx + 1}. [{item.category}] {item.titleZh}
              </option>
            );
          })}
        </select>
        <Button
          size="sm"
          variant="outline"
          onClick={handleRandom}
          className="border-stone-200 bg-white text-xs shrink-0"
        >
          <Dices className="h-3.5 w-3.5" />
          随机一题
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <Card className="border-stone-200 bg-white">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-base text-slate-900">{topic.titleZh}</CardTitle>
              <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setViewLevel("5.5")}
                  className={`rounded-md px-2 py-0.5 transition ${
                    viewLevel === "5.5" ? "bg-white font-semibold shadow-xs" : "text-slate-500"
                  }`}
                >
                  5.5 大白话
                </button>
                <button
                  type="button"
                  onClick={() => setViewLevel("7.5")}
                  className={`rounded-md px-2 py-0.5 transition ${
                    viewLevel === "7.5"
                      ? "bg-rose-600 font-semibold text-white"
                      : "text-slate-500"
                  }`}
                >
                  7.0+ 升级
                </button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  {viewLevel === "7.5" ? "地道 7.0+ 示范" : "5.5 起步句"}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(
                      viewLevel === "7.5"
                        ? topic.levelComparison.upgraded75
                        : topic.levelComparison.plain55,
                      { rate: 0.92 }
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  跟读
                </button>
              </div>
              <p className="text-sm leading-relaxed text-slate-900">
                {viewLevel === "7.5"
                  ? topic.levelComparison.upgraded75
                  : topic.levelComparison.plain55}
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {topic.levelComparison.naturalChunks.map((c) => (
                <button
                  key={c.chunk}
                  type="button"
                  onClick={() => speakEnglish(c.chunk, { rate: 0.9 })}
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-left hover:border-rose-300 transition"
                >
                  <div className="flex items-center justify-between gap-1 text-xs font-semibold text-slate-900">
                    <span>{c.chunk}</span>
                    <Volume2 className="h-3 w-3 text-slate-400 shrink-0" />
                  </div>
                  <div className="text-[11px] text-slate-500">{c.zh}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-stone-200 bg-white flex flex-col">
          <CardContent className="flex flex-1 flex-col space-y-3 pt-4">
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-3 space-y-2 text-xs">
              <div className="font-semibold text-slate-900">
                Part 2：{topic.part2CueCard.prompt}
              </div>
              <div className="flex items-start justify-between gap-2 border-t border-stone-200 pt-2 text-slate-700">
                <span>Part 3：{topic.part3Question}</span>
                <button
                  type="button"
                  onClick={() => speakEnglish(topic.part3Question, { rate: 0.95 })}
                  className="shrink-0 text-slate-400 hover:text-slate-800"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setTimerSec(timerSec === null ? 60 : null)}
              >
                <Timer className="h-3.5 w-3.5" />
                {timerSec !== null ? `倒计时 ${timerSec}s` : "开启 1 分钟计时"}
              </Button>
            </div>

            <VoiceRecorderWidget
              recordingId={`sandbox-${topic.id}`}
              compact
              label="iPhone / 电脑语音录入 & 回放检验"
              currentRating={rating}
              onRecorded={({ recordingId, durationSec }) => {
                setRecordedSec(durationSec);
                onLogSpeaking?.({
                  id: `sandbox-sp-${topic.id}`,
                  title: `口语话题：${topic.titleZh}`,
                  sentence: topic.part2CueCard.prompt,
                  recordingId,
                  durationSec,
                  status: rating ?? "fluent",
                });
              }}
              onRate={(nextRating, durationSec) => {
                setRating(nextRating);
                setRecordedSec(durationSec);
                onLogSpeaking?.({
                  id: `sandbox-sp-${topic.id}`,
                  title: `口语话题：${topic.titleZh}`,
                  sentence: topic.part2CueCard.prompt,
                  recordingId: `sandbox-${topic.id}`,
                  durationSec,
                  status: nextRating,
                });
              }}
            />

            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>我的口语要点备忘（自动保存）</span>
                {(speakingMemory[topic.id]?.practiceCount ?? 0) > 0 && (
                  <span className="font-medium text-teal-700">
                    已练 {speakingMemory[topic.id]?.practiceCount} 次
                  </span>
                )}
              </div>
              <Textarea
                value={speakingMemory[topic.id]?.note ?? ""}
                onChange={(e) => onSetSpeakingNote(topic.id, e.target.value)}
                placeholder="记 3 个属于你自己的真实故事关键词（如：subway, café, rain sounds），下次打开直接回看..."
                className="min-h-[76px] resize-y border-stone-200 bg-stone-50/50 text-base sm:text-xs leading-relaxed"
              />
            </div>

            <Button
              onClick={() => {
                onRecordSpeakingPractice(topic.id);
                onLogSpeaking?.({
                  id: `sandbox-sp-${topic.id}`,
                  title: `口语话题：${topic.titleZh}`,
                  sentence: topic.part2CueCard.prompt,
                  recordingId: recordedSec > 0 ? `sandbox-${topic.id}` : undefined,
                  durationSec: recordedSec > 0 ? recordedSec : undefined,
                  status: rating ?? "fluent",
                });
                onAddWin(`开口练习：${topic.titleZh}`, "speaking");
                setLogged(true);
              }}
              className="mt-auto w-full bg-teal-700 text-white hover:bg-teal-600"
            >
              <CheckCircle2 className="h-4 w-4" />
              {logged ? "已记入今日打卡单！" : "完成开口 · 记入今日打卡单"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
