"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  buildWechatCheckinText,
  createEmptyDailyLog,
  formatZhDateLabel,
  getSpeakingTakes,
  type DailyStudyLog,
  type SpeakingRecordingTake,
} from "@/lib/daily-log";
import type { CloudSyncStatus } from "@/lib/use-flow-store";
import { loadVoiceRecordingUrl } from "@/lib/voice-store";
import { speakEnglish } from "@/lib/sound";
import { VoiceRecorderWidget, type SpeakingSelfRating } from "./VoiceRecorderWidget";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Download,
  Headphones,
  BookOpen,
  Mic,
  PenLine,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Play,
  Pause,
  CloudCheck,
  CloudOff,
  Loader2,
  Flame,
  Sparkles,
  X,
  Plus,
  Volume2,
} from "lucide-react";

interface DailyReportCardProps {
  dailyLogs: Record<string, DailyStudyLog>;
  todayKey: string;
  streakDays: number;
  syncStatus: CloudSyncStatus;
  masteredWeaponCount: number;
  totalWeaponCount: number;
  mastered777Count: number;
  total777Count: number;
  missed777Count: number;
  onJumpTo777Missed: () => void;
  onJumpToMastery: () => void;
  onJumpToWriting: () => void;
  onJumpToSpeaking: () => void;
  onAppendSpeakingTake: (
    dateKey: string,
    itemMeta: {
      id: string;
      title: string;
      sentence?: string;
      status?: "fluent" | "shaky";
    },
    take: Omit<SpeakingRecordingTake, "recordedAt">
  ) => void;
  onRateSpeakingTake: (
    dateKey: string,
    itemId: string,
    recordingId: string,
    rating: "fluent" | "shaky",
    fallbackMeta?: { title: string; sentence?: string; durationSec?: number }
  ) => void;
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return dateKey;
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function InlineVoicePlayback({
  recordingId,
  durationSec,
}: {
  recordingId: string;
  durationSec?: number;
}) {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const handleToggle = async () => {
    if (playing && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }

    if (!urlRef.current) {
      const loaded = await loadVoiceRecordingUrl(recordingId);
      if (!loaded) {
        setMissing(true);
        return;
      }
      urlRef.current = loaded.url;
    }

    if (!audioRef.current) {
      const el = new Audio(urlRef.current);
      el.onended = () => setPlaying(false);
      el.onpause = () => setPlaying(false);
      audioRef.current = el;
    }

    audioRef.current.currentTime = 0;
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  if (missing) {
    return (
      <span className="text-[11px] text-slate-400">
        本机录音已清理{durationSec ? `（原 ${durationSec}s）` : ""}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 hover:bg-rose-100 active:scale-95 transition"
    >
      {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
      <span>{playing ? "播放中" : `回放${durationSec ? ` ${durationSec}s` : ""}`}</span>
    </button>
  );
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let cur = "";
  for (const ch of text) {
    const test = cur + ch;
    if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
      lines.push(cur);
      cur = ch;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function renderReportPosterDataUrl(
  log: DailyStudyLog,
  dateLabel: string,
  streakDays: number,
  summaryMeta: {
    masteredWeaponCount: number;
    totalWeaponCount: number;
    mastered777Count: number;
    total777Count: number;
  }
): string {
  const width = 760;
  const pad = 36;
  const contentW = width - pad * 2;
  const dpr = 2;

  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");
  if (!mctx) return "";

  const fontSans =
    '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

  interface SectionSpec {
    title: string;
    accent: string;
    bg: string;
    okLines: string[];
    weakLines: string[];
    emptyText: string;
  }

  const lOk = log.listening.filter((x) => x.status === "correct");
  const lErr = log.listening.filter((x) => x.status === "wrong");
  const vOk = log.vocab.filter((x) => x.status === "mastered");
  const vWeak = log.vocab.filter((x) => x.status === "shaky");
  const sOk = log.speaking.filter((x) => x.status === "fluent");
  const sWeak = log.speaking.filter((x) => x.status === "shaky");
  const wOk = log.writing.filter((x) => x.status === "mastered");
  const wWeak = log.writing.filter((x) => x.status === "shaky");

  const sections: SectionSpec[] = [
    {
      title: `一、听力（${log.listening.length} 项：对 ${lOk.length} / 错 ${lErr.length}）`,
      accent: "#0369a1",
      bg: "#f0f9ff",
      okLines:
        lOk.length > 0
          ? [
              `已听对/拼对：${lOk
                .slice(0, 14)
                .map((x) => x.label)
                .join("、")}${lOk.length > 14 ? ` 等 ${lOk.length} 项` : ""}`,
            ]
          : [],
      weakLines: lErr.map((x) =>
        x.wrongInput
          ? `错题：${x.label}（${x.detail}）— 错写成 ${x.wrongInput}`
          : `错题：${x.label}（${x.detail}）`
      ),
      emptyText: "今日暂未练习听力",
    },
    {
      title: `二、单词与核心表达（${log.vocab.length} 项：熟练 ${vOk.length} / 不熟练 ${vWeak.length}）`,
      accent: "#0f766e",
      bg: "#f0fdfa",
      okLines:
        vOk.length > 0
          ? [
              `已掌握：${vOk
                .slice(0, 12)
                .map((x) => `${x.phrase}（${x.meaning}）`)
                .join("；")}${vOk.length > 12 ? ` 等 ${vOk.length} 项` : ""}`,
            ]
          : [],
      weakLines: vWeak.map((x) => `不熟练：${x.phrase}（${x.meaning}）`),
      emptyText: "今日暂未练习单词",
    },
    {
      title: `三、口语语音自检（${log.speaking.length} 项：顺畅 ${sOk.length} / 卡壳 ${sWeak.length}）`,
      accent: "#be123c",
      bg: "#fff1f2",
      okLines: sOk.map((x) => {
        const takes = getSpeakingTakes(x);
        const totalSec = takes.reduce((s, t) => s + (t.durationSec || 0), 0);
        return `顺畅：${x.title}${
          takes.length > 0 ? ` [已录${takes.length}条共${totalSec}s自检]` : ""
        }`;
      }),
      weakLines: sWeak.map((x) => {
        const takes = getSpeakingTakes(x);
        const totalSec = takes.reduce((s, t) => s + (t.durationSec || 0), 0);
        return `卡壳待练：${x.title}${
          takes.length > 0 ? ` [录音${takes.length}条共${totalSec}s]` : ""
        }`;
      }),
      emptyText: "今日暂未录入口语",
    },
    {
      title: `四、作文表达（${log.writing.length} 项：已通 ${wOk.length} / 不熟练 ${wWeak.length}）`,
      accent: "#4338ca",
      bg: "#eef2ff",
      okLines: wOk
        .slice(0, 10)
        .map(
          (x) =>
            `已掌握：${x.expression}（${x.title}）${
              x.sampleSentence ? ` — ${x.sampleSentence.slice(0, 72)}` : ""
            }`
        ),
      weakLines: wWeak.map((x) => `不熟练：${x.expression}（${x.note ?? x.title}）`),
      emptyText: "今日暂未练习作文表达",
    },
  ];

  // Pre-measure height
  mctx.font = `15px ${fontSans}`;
  const lineH = 24;
  let totalHeight = 175;
  const wrappedSections = sections.map((sec) => {
    const okWrapped = sec.okLines.flatMap((t) => wrapCanvasText(mctx, t, contentW - 44));
    const weakWrapped = sec.weakLines.flatMap((t) => wrapCanvasText(mctx, t, contentW - 44));
    const bodyCount =
      okWrapped.length + weakWrapped.length > 0
        ? okWrapped.length + weakWrapped.length + (okWrapped.length > 0 && weakWrapped.length > 0 ? 0.5 : 0)
        : 1;
    const boxH = 54 + Math.ceil(bodyCount * lineH) + 18;
    totalHeight += boxH + 16;
    return { ...sec, okWrapped, weakWrapped, boxH };
  });
  totalHeight += 76;

  const canvas = document.createElement("canvas");
  canvas.width = width * dpr;
  canvas.height = totalHeight * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.scale(dpr, dpr);

  // Warm paper background
  ctx.fillStyle = "#faf8f5";
  ctx.fillRect(0, 0, width, totalHeight);

  // Header card
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(pad, pad, contentW, 114, 18);
  ctx.fill();

  ctx.fillStyle = "#5eead4";
  ctx.font = `600 13px ${fontSans}`;
  ctx.fillText("IELTS FLOW 7.5 · 每日学习打卡单", pad + 24, pad + 34);

  ctx.fillStyle = "#ffffff";
  ctx.font = `700 24px ${fontSans}`;
  ctx.fillText(dateLabel, pad + 24, pad + 68);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = `13px ${fontSans}`;
  ctx.fillText(
    `连续打卡 ${streakDays} 天  ·  累计招式 ${summaryMeta.masteredWeaponCount}/${summaryMeta.totalWeaponCount}  ·  777听写 ${summaryMeta.mastered777Count}/${summaryMeta.total777Count}`,
    pad + 24,
    pad + 95
  );

  let y = pad + 132;
  for (const sec of wrappedSections) {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#e7e5e4";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pad, y, contentW, sec.boxH, 16);
    ctx.fill();
    ctx.stroke();

    // Section title strip
    ctx.fillStyle = sec.bg;
    ctx.beginPath();
    ctx.roundRect(pad + 1, y + 1, contentW - 2, 40, [15, 15, 0, 0]);
    ctx.fill();

    ctx.fillStyle = sec.accent;
    ctx.font = `700 15px ${fontSans}`;
    ctx.fillText(sec.title, pad + 20, y + 26);

    let cy = y + 62;
    ctx.font = `14px ${fontSans}`;
    if (sec.okWrapped.length === 0 && sec.weakWrapped.length === 0) {
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(sec.emptyText, pad + 22, cy);
    } else {
      ctx.fillStyle = "#1e293b";
      for (const line of sec.okWrapped) {
        ctx.fillText(line, pad + 22, cy);
        cy += lineH;
      }
      if (sec.okWrapped.length > 0 && sec.weakWrapped.length > 0) {
        cy += 8;
      }
      ctx.fillStyle = "#be123c";
      for (const line of sec.weakWrapped) {
        ctx.fillText(line, pad + 22, cy);
        cy += lineH;
      }
    }
    y += sec.boxH + 16;
  }

  // Footer
  ctx.fillStyle = "#64748b";
  ctx.font = `12px ${fontSans}`;
  ctx.fillText("可直接发给老师检查今日听说读写练习情况与薄弱项", pad + 6, y + 24);

  return canvas.toDataURL("image/png");
}

export function DailyReportCard({
  dailyLogs,
  todayKey,
  streakDays,
  syncStatus,
  masteredWeaponCount,
  totalWeaponCount,
  mastered777Count,
  total777Count,
  missed777Count,
  onJumpTo777Missed,
  onJumpToMastery,
  onJumpToWriting,
  onJumpToSpeaking,
  onAppendSpeakingTake,
  onRateSpeakingTake,
}: DailyReportCardProps) {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);

  // Inline speaking voice catch-up state (append-only, never overwrites history)
  const [activeCatchupItemId, setActiveCatchupItemId] = useState<string | null>(null);
  const [catchupRecordingId, setCatchupRecordingId] = useState<string>("");
  const [catchupRating, setCatchupRating] = useState<SpeakingSelfRating | undefined>(
    undefined
  );
  const [freeOpen, setFreeOpen] = useState(false);
  const [freeTitle, setFreeTitle] = useState("");
  const [freeRecordingId, setFreeRecordingId] = useState<string>("");
  const [freeRating, setFreeRating] = useState<SpeakingSelfRating | undefined>(
    undefined
  );

  const openCatchupForItem = (itemId: string) => {
    if (activeCatchupItemId === itemId) {
      setActiveCatchupItemId(null);
      return;
    }
    setActiveCatchupItemId(itemId);
    setCatchupRecordingId(`catchup-${itemId}-${Date.now()}`);
    setCatchupRating(undefined);
  };

  const openFreeCatchup = () => {
    setFreeOpen((prev) => {
      const next = !prev;
      if (next) {
        setFreeRecordingId(`free-sp-${Date.now()}`);
        setFreeRating(undefined);
      }
      return next;
    });
  };

  const formatTimeShort = (iso?: string) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };

  const activeDate = selectedDate || todayKey;

  const availableDates = useMemo(() => {
    const set = new Set<string>(Object.keys(dailyLogs));
    if (todayKey) set.add(todayKey);
    return Array.from(set).sort().reverse();
  }, [dailyLogs, todayKey]);

  const latestActiveDate = useMemo(() => {
    return availableDates.find((dk) => {
      const l = dailyLogs[dk];
      return (
        l &&
        l.listening.length + l.vocab.length + l.speaking.length + l.writing.length > 0
      );
    });
  }, [availableDates, dailyLogs]);

  const log: DailyStudyLog = useMemo(() => {
    if (!activeDate) return createEmptyDailyLog("");
    return dailyLogs[activeDate] ?? createEmptyDailyLog(activeDate);
  }, [dailyLogs, activeDate]);

  const dateLabel = formatZhDateLabel(activeDate, todayKey);

  const lOk = log.listening.filter((x) => x.status === "correct");
  const lErr = log.listening.filter((x) => x.status === "wrong");
  const vOk = log.vocab.filter((x) => x.status === "mastered");
  const vWeak = log.vocab.filter((x) => x.status === "shaky");
  const sOk = log.speaking.filter((x) => x.status === "fluent");
  const sWeak = log.speaking.filter((x) => x.status === "shaky");
  const wOk = log.writing.filter((x) => x.status === "mastered");
  const wWeak = log.writing.filter((x) => x.status === "shaky");

  const totalCount =
    log.listening.length + log.vocab.length + log.speaking.length + log.writing.length;
  const totalWeakCount = lErr.length + vWeak.length + sWeak.length + wWeak.length;

  const handleCopyText = async () => {
    const text = buildWechatCheckinText(log, streakDays);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback textarea copy for older iOS
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleGeneratePoster = () => {
    const dataUrl = renderReportPosterDataUrl(log, dateLabel, streakDays, {
      masteredWeaponCount,
      totalWeaponCount,
      mastered777Count,
      total777Count,
    });
    if (!dataUrl) return;
    setPosterPreviewUrl(dataUrl);
  };

  const handleDownloadPoster = () => {
    if (!posterPreviewUrl) return;
    const link = document.createElement("a");
    link.href = posterPreviewUrl;
    link.download = `ielts-checkin-${activeDate || "today"}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Top Toolbar (Excluded from Screenshot Card Below) */}
      <div className="rounded-2xl border border-stone-200 bg-white p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => activeDate && setSelectedDate(shiftDateKey(activeDate, -1))}
              aria-label="前一天"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-slate-600 hover:bg-stone-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <select
              aria-label="选择打卡日期"
              value={activeDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="h-8 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-600"
            >
              {!availableDates.includes(activeDate) && activeDate && (
                <option value={activeDate}>{dateLabel}</option>
              )}
              {availableDates.map((dk) => {
                const l = dailyLogs[dk];
                const cnt = l
                  ? l.listening.length +
                    l.vocab.length +
                    l.speaking.length +
                    l.writing.length
                  : 0;
                return (
                  <option key={dk} value={dk}>
                    {formatZhDateLabel(dk, todayKey)}
                    {cnt > 0 ? ` · ${cnt}项` : ""}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              disabled={!activeDate || activeDate >= todayKey}
              onClick={() => activeDate && setSelectedDate(shiftDateKey(activeDate, 1))}
              aria-label="后一天"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-slate-600 hover:bg-stone-100 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Cloud Sync Badge */}
          <div className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            {syncStatus === "synced" && (
              <>
                <CloudCheck className="h-3.5 w-3.5 text-teal-600" />
                <span>云端跨设备已同步</span>
              </>
            )}
            {(syncStatus === "loading" || syncStatus === "saving") && (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-600" />
                <span>正在同步进度…</span>
              </>
            )}
            {syncStatus === "local-only" && (
              <>
                <CloudOff className="h-3.5 w-3.5 text-slate-400" />
                <span>本机已记忆进度</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={handleGeneratePoster}
            className="flex-1 sm:flex-none h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" />
            生成打卡长图（发给老师）
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopyText}
            className="flex-1 sm:flex-none h-9 rounded-xl border-stone-300 bg-white text-slate-800 text-xs font-semibold"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-teal-600" />
                已复制文字打卡！
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                复制文字版打卡
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Poster Preview Modal for iPhone Long-Press Save + Desktop Download */}
      {posterPreviewUrl && (
        <div className="rounded-2xl border-2 border-teal-500 bg-white p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-slate-900">
                打卡长图已生成！iPhone 长按图片即可「存储到照片」直接发老师
              </p>
              <p className="text-[11px] text-slate-500">
                电脑端也可直接点右侧下载 PNG
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                onClick={handleDownloadPoster}
                className="h-8 bg-teal-700 hover:bg-teal-600 text-white text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                下载 PNG
              </Button>
              <button
                type="button"
                onClick={() => setPosterPreviewUrl(null)}
                aria-label="关闭长图预览"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 text-slate-500 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterPreviewUrl}
            alt="雅思每日打卡单长图"
            className="w-full rounded-xl border border-stone-200"
          />
        </div>
      )}

      {/* ==================== SCREENSHOT-READY CHECK-IN CARD ==================== */}
      <Card className="overflow-hidden border-stone-200 bg-white shadow-xs">
        {/* Dark Crisp Header Banner (Looks Awesome in Screenshots) */}
        <div className="bg-slate-900 px-5 py-4 text-white space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-300">
                <Calendar className="h-3.5 w-3.5" />
                <span>IELTS FLOW 7.5 · 每日学习打卡单</span>
              </div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                {dateLabel}
              </h1>
            </div>

            {streakDays > 0 && (
              <Badge className="bg-amber-500/20 text-amber-300 border border-amber-400/30 hover:bg-amber-500/20">
                <Flame className="h-3.5 w-3.5 mr-1 text-amber-400" />
                连续打卡 {streakDays} 天
              </Badge>
            )}
          </div>

          {/* 4-Quadrant Summary Counters */}
          <div className="grid grid-cols-4 gap-2 pt-1">
            {[
              { label: "听力", count: log.listening.length, err: lErr.length, color: "text-sky-300" },
              { label: "单词", count: log.vocab.length, err: vWeak.length, color: "text-teal-300" },
              { label: "口语", count: log.speaking.length, err: sWeak.length, color: "text-rose-300" },
              { label: "作文表达", count: log.writing.length, err: wWeak.length, color: "text-indigo-300" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/10 px-2.5 py-2 text-center"
              >
                <div className={`text-lg font-extrabold leading-none ${stat.color}`}>
                  {stat.count}
                </div>
                <div className="mt-1 text-[11px] text-slate-300">{stat.label}</div>
                {stat.err > 0 && (
                  <div className="mt-0.5 text-[10px] text-rose-300">
                    待固 {stat.err}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-slate-300">
            <span>累计已学通：{masteredWeaponCount} / {totalWeaponCount} 招</span>
            <span>777 听力拼写：{mastered777Count} / {total777Count} 词</span>
          </div>
        </div>

        <CardContent className="p-4 sm:p-5 space-y-4">
          {totalCount === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50/70 py-8 px-4 text-center space-y-3">
              <Sparkles className="mx-auto h-7 w-7 text-teal-600" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  这一天还没有练习记录
                </p>
                <p className="text-xs text-slate-500">
                  去「一招吃透」练 1 招（含听力 + 单词 + 口语录音 + 写作套壳）或去「777听写」拼 5 个词，这里会自动按 4 个模块生成可发给老师的打卡单。
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  size="sm"
                  onClick={onJumpToMastery}
                  className="bg-teal-700 hover:bg-teal-600 text-white"
                >
                  去学今天的第 1 招
                </Button>
                {latestActiveDate && latestActiveDate !== activeDate && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedDate(latestActiveDate)}
                    className="border-stone-300 bg-white text-slate-700"
                  >
                    查看有记录的那天（{latestActiveDate}）
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* SECTION 1: 听力 */}
              <section className="rounded-2xl border border-sky-200/80 bg-sky-50/30 overflow-hidden">
                <div className="flex items-center justify-between gap-2 bg-sky-50 px-3.5 py-2.5 border-b border-sky-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900">
                    <Headphones className="h-4 w-4 text-sky-600" />
                    <span>① 听力（777 拼写 & 同义替换）</span>
                  </div>
                  <span className="text-[11px] font-medium text-sky-800">
                    对 {lOk.length} · 错 {lErr.length}
                  </span>
                </div>
                <div className="p-3.5 space-y-2.5 text-xs">
                  {log.listening.length === 0 ? (
                    <p className="text-slate-400">今日暂未练习听力部分</p>
                  ) : (
                    <>
                      {lOk.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-teal-700">
                            ✓ 已听对 / 拼对（{lOk.length}）
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {lOk.map((item) => (
                              <span
                                key={item.id}
                                className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-white px-2 py-1 text-slate-800"
                              >
                                <span className="font-mono font-semibold">{item.label}</span>
                                <span className="text-[10px] text-slate-500">{item.detail}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {lErr.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-semibold text-rose-700">
                            ✗ 拼错 / 答错待巩固（{lErr.length}）
                          </div>
                          <div className="space-y-1">
                            {lErr.map((item) => (
                              <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1.5"
                              >
                                <div>
                                  <span className="font-mono font-bold text-rose-900">
                                    {item.label}
                                  </span>
                                  <span className="ml-1.5 text-[11px] text-slate-600">
                                    {item.detail}
                                  </span>
                                </div>
                                {item.wrongInput && (
                                  <span className="text-[11px] text-rose-700">
                                    错写成：<span className="font-mono line-through">{item.wrongInput}</span>
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </section>

              {/* SECTION 2: 单词与核心表达 */}
              <section className="rounded-2xl border border-teal-200/80 bg-teal-50/30 overflow-hidden">
                <div className="flex items-center justify-between gap-2 bg-teal-50 px-3.5 py-2.5 border-b border-teal-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>② 单词与核心表达</span>
                  </div>
                  <span className="text-[11px] font-medium text-teal-800">
                    熟练 {vOk.length} · 不熟练 {vWeak.length}
                  </span>
                </div>
                <div className="p-3.5 space-y-2.5 text-xs">
                  {log.vocab.length === 0 ? (
                    <p className="text-slate-400">今日暂未练习单词部分</p>
                  ) : (
                    <>
                      {vOk.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-teal-700">
                            ✓ 已掌握（{vOk.length}）
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {vOk.map((item) => (
                              <span
                                key={item.id}
                                className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-white px-2 py-1 text-slate-800"
                              >
                                <span className="font-semibold">{item.phrase}</span>
                                <span className="text-[10px] text-slate-500">{item.meaning}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {vWeak.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-semibold text-amber-800">
                            ⚠ 还不熟练（{vWeak.length}）
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {vWeak.map((item) => (
                              <span
                                key={item.id}
                                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2 py-1 text-amber-950"
                              >
                                <span className="font-semibold">{item.phrase}</span>
                                <span className="text-[10px] text-amber-800">{item.meaning}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </section>

              {/* SECTION 3: 口语（语音录入 & 回放检验 + 随时补录不覆盖历史） */}
              <section className="rounded-2xl border border-rose-200/80 bg-rose-50/30 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-rose-50 px-3.5 py-2.5 border-b border-rose-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                    <Mic className="h-4 w-4 text-rose-600" />
                    <span>③ 口语（语音录入 & 回放自检）</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-rose-800">
                      顺畅 {sOk.length} · 卡壳 {sWeak.length}
                    </span>
                    <button
                      type="button"
                      onClick={openFreeCatchup}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500 active:scale-95 transition"
                    >
                      <Plus className="h-3 w-3" />
                      <span>自由补录口语</span>
                    </button>
                  </div>
                </div>
                <div className="p-3.5 space-y-2.5 text-xs">
                  {/* Standalone Free Speaking Catch-up Drawer (Appends a Brand New Entry) */}
                  {freeOpen && freeRecordingId && (
                    <div className="rounded-xl border border-rose-300 bg-white p-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-950">
                          自由补录一段口语（新增记录，绝不覆盖任何历史录音）
                        </span>
                        <button
                          type="button"
                          onClick={() => setFreeOpen(false)}
                          className="text-slate-400 hover:text-slate-700"
                          aria-label="收起自由补录"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={freeTitle}
                        onChange={(e) => setFreeTitle(e.target.value)}
                        placeholder="选填标题（如：今日招式串联复述 / Part 2 练习，不填自动命名）"
                        className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-base sm:text-xs text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none"
                      />
                      <VoiceRecorderWidget
                        key={freeRecordingId}
                        recordingId={freeRecordingId}
                        compact
                        label="点开始录音，录完马上回放检验"
                        currentRating={freeRating}
                        onRecorded={({ recordingId, durationSec }) => {
                          const now = new Date();
                          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
                            now.getMinutes()
                          ).padStart(2, "0")}`;
                          const title =
                            freeTitle.trim() || `口语自由补录（${hhmm}）`;
                          onAppendSpeakingTake(
                            activeDate,
                            {
                              id: `free-${recordingId}`,
                              title,
                              status: freeRating ?? "fluent",
                            },
                            {
                              recordingId,
                              durationSec,
                              rating: freeRating ?? "fluent",
                            }
                          );
                        }}
                        onRate={(rating, durationSec) => {
                          setFreeRating(rating);
                          const now = new Date();
                          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
                            now.getMinutes()
                          ).padStart(2, "0")}`;
                          const title =
                            freeTitle.trim() || `口语自由补录（${hhmm}）`;
                          onRateSpeakingTake(
                            activeDate,
                            `free-${freeRecordingId}`,
                            freeRecordingId,
                            rating,
                            { title, durationSec }
                          );
                        }}
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setFreeTitle("");
                            setFreeRecordingId(`free-sp-${Date.now()}`);
                            setFreeRating(undefined);
                          }}
                          className="text-[11px] font-semibold text-rose-700 hover:underline"
                        >
                          + 再新增一条自由录音（保留上一条）
                        </button>
                      </div>
                    </div>
                  )}

                  {log.speaking.length === 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-slate-500">
                      <span>点右上角「自由补录口语」，或在「一招吃透 / 真实口语」录音后会自动打卡到这里</span>
                      <button
                        type="button"
                        onClick={onJumpToSpeaking}
                        className="rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        去口语题库 →
                      </button>
                    </div>
                  ) : (
                    log.speaking.map((item) => {
                      const takes = getSpeakingTakes(item);
                      const isCatchingUp = activeCatchupItemId === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-3 space-y-2 ${
                            item.status === "shaky"
                              ? "border-amber-300 bg-amber-50/70"
                              : "border-stone-200 bg-white"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                              {item.status === "fluent" ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                              ) : (
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                              )}
                              <span className="font-bold text-slate-900">{item.title}</span>
                              <Badge
                                className={
                                  item.status === "fluent"
                                    ? "bg-teal-50 text-teal-700 border border-teal-200 text-[10px]"
                                    : "bg-amber-100 text-amber-900 border border-amber-300 text-[10px]"
                                }
                              >
                                {item.status === "fluent" ? "顺畅" : "卡壳不熟练"}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {item.sentence && (
                                <button
                                  type="button"
                                  onClick={() => speakEnglish(item.sentence!, { rate: 0.92 })}
                                  className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-rose-300 hover:text-rose-700"
                                >
                                  <Volume2 className="h-3 w-3" />
                                  <span>听范读</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => openCatchupForItem(item.id)}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                                  isCatchingUp
                                    ? "border-slate-900 bg-slate-900 text-white"
                                    : "border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100"
                                }`}
                              >
                                <Mic className="h-3 w-3" />
                                <span>
                                  {isCatchingUp
                                    ? "收起录音"
                                    : takes.length > 0
                                      ? "追加录音"
                                      : "语音补录"}
                                </span>
                              </button>
                            </div>
                          </div>

                          {item.sentence && (
                            <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                              “{item.sentence}”
                            </p>
                          )}

                          {/* All Historical Voice Takes (Append-Only, Never Overwritten!) */}
                          {takes.length > 0 && (
                            <div className="pl-5 space-y-1.5 pt-0.5">
                              <div className="text-[10px] font-medium text-slate-400">
                                历史录音记录（共 {takes.length} 条，全部保留不覆盖）：
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {takes.map((take, idx) => (
                                  <div
                                    key={take.recordingId}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50/80 px-2 py-1"
                                  >
                                    <span className="text-[10px] font-mono text-slate-500">
                                      #{idx + 1}
                                      {formatTimeShort(take.recordedAt)
                                        ? ` ${formatTimeShort(take.recordedAt)}`
                                        : ""}
                                    </span>
                                    <InlineVoicePlayback
                                      recordingId={take.recordingId}
                                      durationSec={take.durationSec}
                                    />
                                    {take.rating === "shaky" && (
                                      <span className="text-[10px] font-medium text-amber-700">
                                        卡壳
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Inline iPhone Voice Catch-Up Recorder (Generates Unique ID per Take) */}
                          {isCatchingUp && catchupRecordingId && (
                            <div className="pt-1 space-y-2">
                              <VoiceRecorderWidget
                                key={catchupRecordingId}
                                recordingId={catchupRecordingId}
                                compact
                                label={`为「${item.title}」追加一条新录音（保留历史记录）`}
                                currentRating={catchupRating}
                                onRecorded={({ recordingId, durationSec }) => {
                                  onAppendSpeakingTake(
                                    activeDate,
                                    {
                                      id: item.id,
                                      title: item.title,
                                      sentence: item.sentence,
                                      status: catchupRating ?? item.status,
                                    },
                                    {
                                      recordingId,
                                      durationSec,
                                      rating: catchupRating ?? "fluent",
                                    }
                                  );
                                }}
                                onRate={(rating, durationSec) => {
                                  setCatchupRating(rating);
                                  onRateSpeakingTake(
                                    activeDate,
                                    item.id,
                                    catchupRecordingId,
                                    rating,
                                    {
                                      title: item.title,
                                      sentence: item.sentence,
                                      durationSec,
                                    }
                                  );
                                }}
                              />
                              <div className="flex items-center justify-between text-[11px] px-1">
                                <span className="text-slate-400">
                                  想再录一遍对比？点右侧新建一条，上一条不会被覆盖
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCatchupRecordingId(`catchup-${item.id}-${Date.now()}`);
                                    setCatchupRating(undefined);
                                  }}
                                  className="font-semibold text-rose-700 hover:underline shrink-0"
                                >
                                  + 再追加一条录音
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </section>

              {/* SECTION 4: 作文表达 */}
              <section className="rounded-2xl border border-indigo-200/80 bg-indigo-50/30 overflow-hidden">
                <div className="flex items-center justify-between gap-2 bg-indigo-50 px-3.5 py-2.5 border-b border-indigo-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                    <PenLine className="h-4 w-4 text-indigo-600" />
                    <span>④ 作文表达（套壳 & 自造句）</span>
                  </div>
                  <span className="text-[11px] font-medium text-indigo-800">
                    已通 {wOk.length} · 不熟练 {wWeak.length}
                  </span>
                </div>
                <div className="p-3.5 space-y-2 text-xs">
                  {log.writing.length === 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-slate-500">
                      <span>在「一招吃透」第 3 步填通写作句、或在「顾家北 / Simon 写作」存 1 句造句，会自动打卡到这里</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={onJumpToWriting}
                          className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50"
                        >
                          去练顾家北 / Simon 写作 →
                        </button>
                      </div>
                    </div>
                  ) : (
                    log.writing.map((item) => (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-2.5 space-y-1 ${
                          item.status === "shaky"
                            ? "border-amber-300 bg-amber-50/70"
                            : "border-stone-200 bg-white"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5">
                            {item.status === "mastered" ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                            ) : (
                              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                            )}
                            <span className="font-bold text-slate-900">{item.expression}</span>
                            <span className="text-[11px] text-slate-500">· {item.title}</span>
                          </div>
                          {item.status === "shaky" && (
                            <Badge className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px]">
                              卡壳待复习
                            </Badge>
                          )}
                        </div>
                        {item.sampleSentence && (
                          <p className="text-[11px] text-slate-600 leading-relaxed pl-5">
                            {item.sampleSentence}
                          </p>
                        )}
                        {item.note && (
                          <p className="text-[11px] text-amber-800 pl-5">{item.note}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </section>

              {/* Consolidated Weak-Spot / Mistakes Summary Box */}
              {totalWeakCount > 0 && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                      <XCircle className="h-4 w-4 text-rose-600" />
                      <span>今日错题 & 不熟练总览（共 {totalWeakCount} 项，明早 2 分钟重点回看）</span>
                    </div>
                    {missed777Count > 0 && (
                      <button
                        type="button"
                        onClick={onJumpTo777Missed}
                        className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
                      >
                        立刻重拼 777 错词 ({missed777Count})
                      </button>
                    )}
                  </div>
                  <div className="text-xs text-rose-950/90 leading-relaxed space-y-1">
                    {lErr.length > 0 && (
                      <p>
                        <span className="font-semibold">听力错题：</span>
                        {lErr.map((x) => x.label).join("、")}
                      </p>
                    )}
                    {vWeak.length > 0 && (
                      <p>
                        <span className="font-semibold">单词不熟：</span>
                        {vWeak.map((x) => x.phrase).join("、")}
                      </p>
                    )}
                    {sWeak.length > 0 && (
                      <p>
                        <span className="font-semibold">口语卡壳：</span>
                        {sWeak.map((x) => x.title).join("、")}
                      </p>
                    )}
                    {wWeak.length > 0 && (
                      <p>
                        <span className="font-semibold">作文卡壳：</span>
                        {wWeak.map((x) => x.expression).join("、")}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
