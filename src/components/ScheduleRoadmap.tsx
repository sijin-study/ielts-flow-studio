"use client";

import { useSyncExternalStore } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SCHEDULE_SLOTS } from "@/data/ielts-content";
import type { EnergyMode } from "@/lib/use-flow-store";
import { ArrowRight, BatteryCharging, BatteryLow } from "lucide-react";

interface ScheduleRoadmapProps {
  energyMode: EnergyMode;
  onChangeEnergyMode: (mode: EnergyMode) => void;
  onJumpToTab: (tab: "daily" | "listening" | "writing" | "speaking") => void;
}

export function ScheduleRoadmap({
  energyMode,
  onChangeEnergyMode,
  onJumpToTab,
}: ScheduleRoadmapProps) {
  const currentHour = useSyncExternalStore(
    () => () => {},
    () => new Date().getHours(),
    () => null
  );

  const isSlotActive = (startHour: number, endHour: number) => {
    if (currentHour === null) return false;
    return currentHour >= startHour && currentHour < endHour;
  };

  return (
    <div className="space-y-3.5">
      {/* Compact 7.5 target bar + A/B Energy toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-slate-600">
          <span className="font-semibold text-slate-800">7.5 目标</span>
          <span>读 <strong className="text-teal-700">8.0+</strong></span>
          <span>·</span>
          <span>听 <strong className="text-amber-700">7.5–8.0</strong></span>
          <span>·</span>
          <span>写 <strong className="text-indigo-700">6.5–7.0</strong></span>
          <span>·</span>
          <span>说 <strong className="text-rose-700">6.5</strong></span>
        </div>

        <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => onChangeEnergyMode("normal")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition ${
              energyMode === "normal"
                ? "bg-white font-semibold text-teal-800 shadow-xs"
                : "text-slate-500"
            }`}
          >
            <BatteryCharging className="h-3.5 w-3.5" />
            A档正常
          </button>
          <button
            type="button"
            onClick={() => onChangeEnergyMode("tired")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition ${
              energyMode === "tired"
                ? "bg-amber-100 font-semibold text-amber-900 shadow-xs"
                : "text-slate-500"
            }`}
          >
            <BatteryLow className="h-3.5 w-3.5" />
            B档疲惫保底
          </button>
        </div>
      </div>

      {/* 4 Daily Windows */}
      <div className="grid gap-3 md:grid-cols-2">
        {SCHEDULE_SLOTS.map((slot) => {
          const activeNow = isSlotActive(slot.startHour, slot.endHour);
          return (
            <Card
              key={slot.id}
              className={
                activeNow
                  ? "border-teal-600 bg-teal-50/30 ring-1 ring-teal-600/20"
                  : "border-stone-200 bg-white"
              }
            >
              <CardContent className="space-y-2.5 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-stone-300 bg-stone-50 font-mono text-xs text-slate-700"
                    >
                      {slot.timeRange}
                    </Badge>
                    <span className="text-sm font-semibold text-slate-900">
                      {slot.title}
                    </span>
                  </div>
                  {activeNow && (
                    <Badge className="bg-teal-700 text-white hover:bg-teal-700">
                      当前
                    </Badge>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-slate-700">
                  {energyMode === "normal" ? slot.normalTask : slot.tiredTask}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    {energyMode === "normal" ? "A档 · 正常" : "B档 · 疲惫保底"}
                  </span>
                  <Button
                    size="xs"
                    onClick={() => onJumpToTab(slot.recommendedTab)}
                    className="bg-slate-900 text-white hover:bg-slate-800"
                  >
                    {slot.recommendedActionLabel}
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
