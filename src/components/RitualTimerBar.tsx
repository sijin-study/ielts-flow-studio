"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  CloudRain,
  VolumeX,
  BookMarked,
  ClipboardCheck,
  CloudCheck,
  KeyRound,
  Cloud,
} from "lucide-react";
import { audioEngine } from "@/lib/sound";
import type { CloudSyncStatus } from "@/lib/use-flow-store";

interface RitualTimerBarProps {
  todayWinCount: number;
  todayReportCount: number;
  streakDays: number;
  syncStatus: CloudSyncStatus;
  onOpenSync: () => void;
  onOpenReport: () => void;
  onOpenTrophy: () => void;
}

export function RitualTimerBar({
  todayWinCount,
  todayReportCount,
  streakDays,
  syncStatus,
  onOpenSync,
  onOpenReport,
  onOpenTrophy,
}: RitualTimerBarProps) {
  const [rainOn, setRainOn] = useState(false);

  useEffect(() => {
    return () => {
      audioEngine.stopRainNoise();
    };
  }, []);

  const handleToggleRain = () => {
    const next = audioEngine.toggleRainNoise();
    setRainOn(next);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#faf8f5]/95 backdrop-blur-md pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between gap-2 px-3.5 sm:px-6">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-xs font-semibold text-white">
            7.5
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base truncate">
            IELTS Flow
          </span>
          <button
            type="button"
            onClick={onOpenSync}
            title="跨设备云同步与进度备份"
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition ${
              syncStatus === "synced" || syncStatus === "saving"
                ? "bg-teal-50 text-teal-700 hover:bg-teal-100"
                : syncStatus === "needs-passphrase"
                  ? "bg-amber-100 text-amber-800 hover:bg-amber-200/80"
                  : "bg-stone-200/70 text-slate-600 hover:bg-stone-200"
            }`}
          >
            {syncStatus === "synced" || syncStatus === "saving" ? (
              <>
                <CloudCheck className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">
                  {syncStatus === "saving" ? "同步中" : "已云同步"}
                </span>
              </>
            ) : syncStatus === "needs-passphrase" ? (
              <>
                <KeyRound className="h-3 w-3 shrink-0" />
                <span>口令同步</span>
              </>
            ) : (
              <>
                <Cloud className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">同步/备份</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant={rainOn ? "default" : "outline"}
            size="sm"
            onClick={handleToggleRain}
            className={`h-8 rounded-lg px-2 sm:px-2.5 text-xs ${
              rainOn
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "border-stone-200 bg-white text-slate-700"
            }`}
            title="白噪音开关"
          >
            {rainOn ? (
              <>
                <CloudRain className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">雨声</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">白噪音</span>
              </>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpenReport}
            className="h-8 rounded-lg border-teal-300 bg-teal-50/80 px-2.5 text-xs font-semibold text-teal-900 hover:bg-teal-100"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-teal-700" />
            <span>打卡单</span>
            <span className="font-mono font-bold text-teal-800">
              {todayReportCount}
            </span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpenTrophy}
            className="h-8 rounded-lg border-amber-200 bg-amber-50/80 px-2 sm:px-2.5 text-xs text-amber-900 hover:bg-amber-100"
            title="记忆本与历史记录"
          >
            <BookMarked className="h-3.5 w-3.5 text-amber-600" />
            <span className="hidden sm:inline">记忆本</span>
            <span className="font-mono font-semibold text-amber-800">
              {todayWinCount}
            </span>
            {streakDays > 0 && (
              <span className="hidden md:inline text-[11px] text-amber-700">
                · {streakDays}天
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
