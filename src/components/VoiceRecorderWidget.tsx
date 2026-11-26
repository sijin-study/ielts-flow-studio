"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { stopSpeaking } from "@/lib/sound";
import {
  detectPreferredAudioMime,
  saveVoiceRecording,
  loadVoiceRecordingUrl,
  deleteVoiceRecording,
} from "@/lib/voice-store";
import {
  Mic,
  Square,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Volume2,
} from "lucide-react";

export type SpeakingSelfRating = "fluent" | "shaky";

interface VoiceRecorderWidgetProps {
  recordingId: string;
  compact?: boolean;
  label?: string;
  onRecorded?: (info: { recordingId: string; durationSec: number }) => void;
  onRate?: (rating: SpeakingSelfRating, durationSec: number) => void;
  currentRating?: SpeakingSelfRating;
}

export function VoiceRecorderWidget({
  recordingId,
  compact = false,
  label = "按住/点按录下你的回答，马上回放检验发音和流利度",
  onRecorded,
  onRate,
  currentRating,
}: VoiceRecorderWidgetProps) {
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const startedAtRef = useRef<number>(0);

  // Load any previously saved recording for this id (survives refresh on iPhone & desktop)
  useEffect(() => {
    let active = true;
    let loadedUrl: string | null = null;
    loadVoiceRecordingUrl(recordingId).then((res) => {
      if (!active) {
        if (res?.url) URL.revokeObjectURL(res.url);
        return;
      }
      if (res) {
        loadedUrl = res.url;
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return res.url;
        });
        setDurationSec(res.durationSec);
      } else {
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return null;
        });
        setDurationSec(0);
      }
    });
    return () => {
      active = false;
      if (loadedUrl) URL.revokeObjectURL(loadedUrl);
    };
  }, [recordingId]);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => {
      setElapsedSec(Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)));
    }, 300);
    return () => clearInterval(t);
  }, [recording]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, []);

  const handleStart = useCallback(async () => {
    setMicError(null);
    // Stop any TTS playback before opening iOS mic so Safari audio session switches cleanly
    stopSpeaking();
    if (audioElRef.current) {
      audioElRef.current.pause();
      setIsPlaying(false);
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicError(
        "当前浏览器不支持网页录音。iPhone 请用系统 Safari 打开，并在「设置 → Safari → 麦克风」设为允许。"
      );
      return;
    }

    try {
      // Short yield so iOS releases SpeechSynthesis audio session before mic capture
      await new Promise((r) => setTimeout(r, 100));
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      streamRef.current = stream;

      const preferredMime = detectPreferredAudioMime();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const finalDur = Math.max(
          1,
          Math.round((Date.now() - startedAtRef.current) / 1000)
        );
        // Stop mic tracks immediately so iPhone restores loudspeaker volume for playback
        stream.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;

        const mimeType = recorder.mimeType || preferredMime || "audio/mp4";
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (blob.size === 0) {
          setMicError("刚才录音太短没录到声音，请点开始后说完整句话再停止。");
          return;
        }
        const nextUrl = URL.createObjectURL(blob);
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextUrl;
        });
        setDurationSec(finalDur);
        await saveVoiceRecording(recordingId, blob, finalDur);
        onRecorded?.({ recordingId, durationSec: finalDur });
      };

      recorderRef.current = recorder;
      startedAtRef.current = Date.now();
      setElapsedSec(0);
      // 250ms timeslice ensures iOS Safari flushes chunks reliably even for short clips
      recorder.start(250);
      setRecording(true);
    } catch {
      setMicError(
        "没拿到麦克风权限：iPhone 请点击 Safari 地址栏左侧「大小 / 图标 → 网站设置 → 麦克风 → 允许」后再点一次。"
      );
    }
  }, [recordingId, onRecorded]);

  const handleStop = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try {
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    setRecording(false);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const el = audioElRef.current;
    if (!el) return;
    stopSpeaking();
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.currentTime = 0;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setMicError("播放被浏览器拦截，请直接点击下方音频条的播放按钮。");
        });
    }
  }, [isPlaying]);

  const handleClear = useCallback(async () => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    setIsPlaying(false);
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setDurationSec(0);
    await deleteVoiceRecording(recordingId);
  }, [recordingId]);

  const formatSec = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  return (
    <div
      className={`rounded-2xl border border-rose-200/80 bg-rose-50/40 ${
        compact ? "p-3 space-y-2.5" : "p-3.5 sm:p-4 space-y-3"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-950">
          <Mic className="h-3.5 w-3.5 text-rose-600 shrink-0" />
          <span>{label}</span>
        </span>
        {recording && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            {formatSec(elapsedSec)}
          </span>
        )}
      </div>

      {/* Primary iPhone Thumb-Friendly Record / Playback Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {!recording ? (
          <Button
            type="button"
            onClick={handleStart}
            className="h-11 min-w-[132px] flex-1 sm:flex-none rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold active:scale-[0.98]"
          >
            <Mic className="h-4 w-4" />
            {audioUrl ? "重新录音" : "点我开始录音"}
          </Button>
        ) : (
          <Button
            type="button"
            variant="destructive"
            onClick={handleStop}
            className="h-11 min-w-[144px] flex-1 sm:flex-none rounded-xl text-sm font-semibold active:scale-[0.98]"
          >
            <Square className="h-4 w-4" />
            说完点此停止 ({elapsedSec}s)
          </Button>
        )}

        {audioUrl && !recording && (
          <>
            <Button
              type="button"
              variant="outline"
              onClick={handleTogglePlay}
              className="h-11 flex-1 sm:flex-none rounded-xl border-rose-300 bg-white text-rose-900 hover:bg-rose-50 text-sm font-semibold"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 text-rose-600" />
                  暂停回放
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 text-rose-600" />
                  回放我的录音 ({durationSec}s)
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={handleClear}
              title="删除重录"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-500 hover:text-rose-700"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Native iOS Safari fallback audio bar with playsInline so tapping always plays smoothly */}
      {audioUrl && !recording && (
        <div className="space-y-2">
          <audio
            ref={audioElRef}
            src={audioUrl}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="w-full h-10 rounded-lg"
          />

          {/* Self-Check Rating: Feeds directly into Daily Report "顺畅" vs "不熟练" */}
          {onRate && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600">
                <Volume2 className="h-3.5 w-3.5 text-rose-500" />
                听完回放，这句你觉得自己说得怎么样？
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onRate("fluent", durationSec)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    currentRating === "fluent"
                      ? "border-teal-600 bg-teal-600 text-white"
                      : "border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-400"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  顺畅拿下
                </button>
                <button
                  type="button"
                  onClick={() => onRate("shaky", durationSec)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    currentRating === "shaky"
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-stone-200 bg-stone-50 text-slate-700 hover:border-amber-400"
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  有点卡壳（标不熟练）
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {micError && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
          {micError}
        </p>
      )}
    </div>
  );
}
