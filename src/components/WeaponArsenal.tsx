"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MASTERY_WEAPONS,
  WEAPON_THEMES,
  type MasteryWeapon,
  type WeaponTheme,
} from "@/data/mastery-weapons";
import type { WeaponMemoryRecord } from "@/lib/use-flow-store";
import type { VaultTab } from "./TrophyDialog";
import { speakEnglish } from "@/lib/sound";
import {
  Award,
  Volume2,
  Play,
  Sparkles,
  CheckCircle2,
  Eye,
  BookMarked,
  RotateCcw,
} from "lucide-react";

interface WeaponArsenalProps {
  masteredWeaponIds: string[];
  weaponMemory: Record<string, WeaponMemoryRecord>;
  onSelectWeaponToPractice: (weaponId: string) => void;
  onQuickReviewWeapon: (weaponId: string) => void;
  onOpenVault: (tab: VaultTab) => void;
  savedWritingCount: number;
  seenWordCount: number;
}

export function WeaponArsenal({
  masteredWeaponIds,
  weaponMemory,
  onSelectWeaponToPractice,
  onQuickReviewWeapon,
  onOpenVault,
  savedWritingCount,
  seenWordCount,
}: WeaponArsenalProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewRevealed, setReviewRevealed] = useState(false);
  const [themeFilter, setThemeFilter] = useState<"全部" | WeaponTheme>("全部");
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);

  const masteredWeapons = useMemo(
    () => MASTERY_WEAPONS.filter((w) => masteredWeaponIds.includes(w.id)),
    [masteredWeaponIds]
  );

  const unmasteredWeapons = useMemo(
    () =>
      MASTERY_WEAPONS.filter(
        (w) =>
          !masteredWeaponIds.includes(w.id) &&
          (themeFilter === "全部" || w.theme === themeFilter)
      ),
    [masteredWeaponIds, themeFilter]
  );

  const activeReviewWeapon: MasteryWeapon | null =
    masteredWeapons.length > 0
      ? masteredWeapons[reviewIdx % masteredWeapons.length]
      : null;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Compact Mastery Overview Card */}
      <Card className="border-stone-200/90 bg-white shadow-xs">
        <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-teal-700" />
              <h1 className="text-base sm:text-lg font-bold text-slate-900">
                我的雅思武器库
              </h1>
            </div>
            <p className="text-xs text-slate-500">
              宁可彻底摸透 {MASTERY_WEAPONS.length} 招听说写全通的王牌，也不去死背 2000 个用不上的单词。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-center">
              <div className="text-lg font-extrabold text-teal-800 leading-none">
                {masteredWeapons.length}
                <span className="text-xs font-medium text-teal-600">
                  {" "}
                  / {MASTERY_WEAPONS.length}
                </span>
              </div>
              <div className="mt-1 text-[10px] text-teal-700">已摸透招式</div>
            </div>

            {masteredWeapons.length > 0 && (
              <Button
                size="sm"
                onClick={() => {
                  setReviewOpen((o) => !o);
                  setReviewRevealed(false);
                }}
                className="bg-slate-900 text-white hover:bg-slate-800 h-11 rounded-xl"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                {reviewOpen ? "收起闪回" : "30 秒闪回复习"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 30-Second Spaced Flashcard Review */}
      {reviewOpen && activeReviewWeapon && (
        <Card className="border-teal-300 bg-gradient-to-b from-teal-50/60 to-white shadow-xs">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <Badge className="bg-teal-700 text-white hover:bg-teal-700">
                30 秒闪回 · {(reviewIdx % masteredWeapons.length) + 1} /{" "}
                {masteredWeapons.length}
              </Badge>
              <span className="text-slate-500">
                先看中文想一想英文，再点揭晓！
              </span>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-2 text-center">
              <div className="text-xs text-slate-400">
                {activeReviewWeapon.bossCheck.scenarioZh}
              </div>
              <div className="text-lg font-bold text-slate-900">
                「{activeReviewWeapon.meaningZh}」
              </div>

              {!reviewRevealed ? (
                <div className="pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setReviewRevealed(true);
                      speakEnglish(activeReviewWeapon.phrase, { rate: 0.9 });
                    }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    我想好了，揭晓 & 听发音
                  </Button>
                </div>
              ) : (
                <div className="pt-2 space-y-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(activeReviewWeapon.phrase, { rate: 0.9 })
                    }
                    className="inline-flex items-center gap-1.5 text-xl font-extrabold text-teal-800 hover:text-teal-600"
                  >
                    <span>{activeReviewWeapon.phrase}</span>
                    <Volume2 className="h-4 w-4" />
                  </button>
                  {weaponMemory[activeReviewWeapon.id]?.customSentence && (
                    <div className="text-xs text-slate-600">
                      你造的句：{weaponMemory[activeReviewWeapon.id].customSentence}
                    </div>
                  )}
                  <div className="flex justify-center gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        onSelectWeaponToPractice(activeReviewWeapon.id)
                      }
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      有点生疏，重新精练
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        onQuickReviewWeapon(activeReviewWeapon.id);
                        setReviewIdx((i) => i + 1);
                        setReviewRevealed(false);
                      }}
                      className="bg-teal-700 text-white hover:bg-teal-600"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      记牢了！下一招
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mastered Weapons List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-semibold text-slate-600">
            已彻底摸透的招式（{masteredWeapons.length}）
          </h2>
          <button
            type="button"
            onClick={() => onOpenVault("writing")}
            className="inline-flex items-center gap-1 text-xs text-amber-700 hover:underline"
          >
            <BookMarked className="h-3.5 w-3.5" />
            打开记忆本（{seenWordCount} 词 · {savedWritingCount} 句）
          </button>
        </div>

        {masteredWeapons.length === 0 ? (
          <Card className="border-dashed border-stone-300 bg-white/70">
            <CardContent className="p-6 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">
                武器库还是空的——先花 3 分钟吃透第 1 招！
              </p>
              <p className="text-xs text-slate-500">
                每打通 1 招（听懂 + 写作通杀 3 题 + 口语开口），它就会自动亮灯收进这里，随时 30 秒闪回复习。
              </p>
              <Button
                onClick={() => onSelectWeaponToPractice(MASTERY_WEAPONS[0].id)}
                className="bg-teal-700 text-white hover:bg-teal-600"
              >
                <Play className="h-4 w-4" />
                去摸透第 1 招：{MASTERY_WEAPONS[0].phrase}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-2.5">
            {masteredWeapons.map((w) => {
              const rec = weaponMemory[w.id];
              return (
                <div
                  key={w.id}
                  className="rounded-2xl border border-teal-200/90 bg-white p-4 space-y-2 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => speakEnglish(w.phrase, { rate: 0.9 })}
                      className="text-left group"
                    >
                      <div className="flex items-center gap-2">
                        <Badge className="bg-teal-50 text-teal-800 border border-teal-200 text-[10px]">
                          第 {w.num} 招
                        </Badge>
                        <span className="text-base font-extrabold text-slate-900 group-hover:text-teal-700">
                          {w.phrase}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-teal-600" />
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {w.meaningZh} · 覆盖：
                        {w.writingShells
                          .map((s) => s.topicTag.split("·")[1]?.trim())
                          .join(" / ")}
                      </div>
                    </button>

                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => onSelectWeaponToPractice(w.id)}
                      className="shrink-0"
                    >
                      再练一遍
                    </Button>
                  </div>

                  {rec?.customSentence && (
                    <div className="rounded-xl bg-stone-50 px-3 py-2 text-xs text-slate-700">
                      <span className="text-[11px] font-semibold text-teal-800 mr-1.5">
                        你的造句：
                      </span>
                      {rec.customSentence}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upcoming Weapons Preview (clean, filterable, expandable to all 60) */}
      <div className="space-y-2.5 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="text-xs font-semibold text-slate-500">
            待解锁招式（点任意 1 招马上开练 · 当前 {unmasteredWeapons.length} 招）
          </h2>
          <div className="flex flex-wrap gap-1">
            {WEAPON_THEMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setThemeFilter(t);
                  setShowAllUpcoming(false);
                }}
                className={`rounded-lg px-2 py-0.5 text-[11px] font-medium transition ${
                  themeFilter === t
                    ? "bg-slate-900 text-white"
                    : "bg-stone-200/70 text-slate-600 hover:bg-stone-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {unmasteredWeapons.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(showAllUpcoming
                ? unmasteredWeapons
                : unmasteredWeapons.slice(0, 12)
              ).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWeaponToPractice(w.id)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-left hover:border-teal-400 hover:bg-teal-50/20 transition"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono text-slate-400">
                        #{w.num}
                      </span>
                      <span className="truncate text-xs font-bold text-slate-900">
                        {w.phrase}
                      </span>
                    </div>
                    <div className="truncate text-[11px] text-slate-500">
                      {w.meaningZh} · {w.theme}
                    </div>
                  </div>
                  <Play className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                </button>
              ))}
            </div>

            {unmasteredWeapons.length > 12 && (
              <div className="flex justify-center pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAllUpcoming((s) => !s)}
                  className="bg-white text-xs"
                >
                  {showAllUpcoming
                    ? "收起列表"
                    : `展开其余 ${unmasteredWeapons.length - 12} 招`}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
