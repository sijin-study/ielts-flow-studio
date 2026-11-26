"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { RitualTimerBar } from "./RitualTimerBar";
import { MasteryEngine } from "./MasteryEngine";
import { Spelling777Arena } from "./Spelling777Arena";
import { EbbinghausReview } from "./EbbinghausReview";
import { DailyReportCard } from "./DailyReportCard";
import { WeaponArsenal } from "./WeaponArsenal";
import { SyncSettingsModal } from "./SyncSettingsModal";
import { ScheduleRoadmap } from "./ScheduleRoadmap";
import { ListeningLab } from "./ListeningLab";
import { WritingLego } from "./WritingLego";
import { SpeakingSandbox } from "./SpeakingSandbox";
import { TrophyDialog, type VaultTab } from "./TrophyDialog";
import { useFlowStore } from "@/lib/use-flow-store";
import {
  LISTENING_SPOT_ITEMS,
  PARAPHRASE_ROUNDS,
  SIMON_ESSAYS,
  type SkillCategory,
} from "@/data/ielts-content";
import { MASTERY_WEAPONS } from "@/data/mastery-weapons";
import { LISTENING_777_WORDS } from "@/data/listening-777";
import { diffDaysBetweenKeys } from "@/lib/ebbinghaus";
import {
  Flame,
  Award,
  Library,
  Sparkles,
  Blocks,
  Headphones,
  Mic,
  Compass,
  ClipboardCheck,
  Brain,
} from "lucide-react";

type TabValue = "mastery" | "spelling777" | "review" | "report" | "arsenal" | "library";
type LibrarySection = "writing" | "listening" | "speaking" | "roadmap";

export function FlowStudioApp() {
  const [activeTab, setActiveTab] = useState<TabValue>("mastery");
  const [librarySection, setLibrarySection] = useState<LibrarySection>("writing");
  const [manualWeaponId, setManualWeaponId] = useState<string | null>(null);
  const [spellingResetNonce, setSpellingResetNonce] = useState(0);
  const [forcedSpellingScope, setForcedSpellingScope] = useState<
    "life" | "academic" | "missed" | undefined
  >(undefined);
  const [trophyOpen, setTrophyOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [vaultTab, setVaultTab] = useState<VaultTab>("words");
  const [selectedEssayId, setSelectedEssayId] = useState<string>(
    SIMON_ESSAYS[3].id
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const {
    wins,
    todayWins,
    todayKey,
    streakDays,
    syncStatus,
    syncCapabilities,
    hasSavedPassphrase,
    energyMode,
    setEnergyMode,
    addWin,
    removeWin,
    customPairs,
    addCustomPair,
    masteredPairIds,
    reviewPairIds,
    seenPairIds,
    markPairsSeen,
    toggleMasteredPair,
    markPairForReview,
    writingDrafts,
    setWritingDraft,
    writingHistory,
    saveWritingEntry,
    removeWritingEntry,
    listeningMemory,
    recordListeningAttempt,
    speakingMemory,
    setSpeakingNote,
    recordSpeakingPractice,
    masteredWeaponIds,
    weaponMemory,
    recordWeaponShell,
    saveWeaponCustomSentence,
    markWeaponMastered,
    toggleWeaponMastered,
    recordWeaponQuickReview,
    spelling777Memory,
    recordSpelling777Attempt,
    dailyLogs,
    logDailyListening,
    logDailyVocab,
    logDailySpeaking,
    appendSpeakingTake,
    rateSpeakingTake,
    logDailyWriting,
    resumeState,
    updateResumeState,
    ebbinghausMap,
    completeEbbinghausReview,
  } = useFlowStore();

  // Smart auto-resume: never force the user back to Weapon #1 if they already mastered it!
  const selectedWeaponId = useMemo(() => {
    if (manualWeaponId) return manualWeaponId;
    if (
      resumeState.lastWeaponId &&
      !masteredWeaponIds.includes(resumeState.lastWeaponId) &&
      MASTERY_WEAPONS.some((w) => w.id === resumeState.lastWeaponId)
    ) {
      return resumeState.lastWeaponId;
    }
    const firstUnmastered = MASTERY_WEAPONS.find(
      (w) => !masteredWeaponIds.includes(w.id)
    );
    if (firstUnmastered) return firstUnmastered.id;
    return resumeState.lastWeaponId ?? MASTERY_WEAPONS[0].id;
  }, [manualWeaponId, resumeState.lastWeaponId, masteredWeaponIds]);

  const handleSelectWeaponId = useCallback(
    (id: string) => {
      setManualWeaponId(id);
      updateResumeState({ lastWeaponId: id });
    },
    [updateResumeState]
  );

  const handleOpenVault = useCallback((tab: VaultTab = "words") => {
    setVaultTab(tab);
    setTrophyOpen(true);
  }, []);

  const handleJumpToEssay = useCallback((essayId: string) => {
    setSelectedEssayId(essayId);
    setLibrarySection("writing");
    setActiveTab("library");
  }, []);

  const handleSelectWeaponToPractice = useCallback(
    (weaponId: string) => {
      handleSelectWeaponId(weaponId);
      setActiveTab("mastery");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [handleSelectWeaponId]
  );

  const handleJumpTo777Missed = useCallback(() => {
    setForcedSpellingScope("missed");
    setSpellingResetNonce((n) => n + 1);
    setActiveTab("spelling777");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleAddWin = useCallback(
    (title: string, category: SkillCategory, note?: string) => {
      addWin(title, category, note, true);
      setToastMsg(`+1 ${title}`);
    },
    [addWin]
  );

  // Also feed ListeningLab spot drills & paraphrase cards directly into today's Daily Report
  const handleRecordListeningTrap = useCallback(
    (itemId: string, isCorrect: boolean) => {
      recordListeningAttempt(itemId, isCorrect);
      const spot = LISTENING_SPOT_ITEMS.find((t) => t.id === itemId);
      if (spot) {
        logDailyListening({
          id: `spot-${itemId}`,
          kind: "paraphrase",
          label: spot.answer,
          detail: `${spot.partTag} · ${spot.scene}（${spot.chineseMeaning}）`,
          status: isCorrect ? "correct" : "wrong",
        });
      }
    },
    [recordListeningAttempt, logDailyListening]
  );

  const allBuiltInPairs = useMemo(
    () => PARAPHRASE_ROUNDS.flatMap((r) => r.pairs),
    []
  );

  const handleToggleMasteredPairWithLog = useCallback(
    (id: string, forceMastered?: boolean) => {
      toggleMasteredPair(id, forceMastered);
      const pair = [...customPairs, ...allBuiltInPairs].find((p) => p.id === id);
      if (pair) {
        const willBeMastered =
          forceMastered !== undefined ? forceMastered : !masteredPairIds.includes(id);
        logDailyVocab({
          id: `pair-${id}`,
          phrase: `${pair.plain} → ${pair.academic}`,
          meaning: pair.zh,
          status: willBeMastered ? "mastered" : "shaky",
          source: "pair",
        });
      }
    },
    [toggleMasteredPair, customPairs, allBuiltInPairs, masteredPairIds, logDailyVocab]
  );

  const handleMarkPairForReviewWithLog = useCallback(
    (id: string) => {
      markPairForReview(id);
      const pair = [...customPairs, ...allBuiltInPairs].find((p) => p.id === id);
      if (pair) {
        logDailyVocab({
          id: `pair-${id}`,
          phrase: `${pair.plain} → ${pair.academic}`,
          meaning: pair.zh,
          status: "shaky",
          source: "pair",
        });
      }
    },
    [markPairForReview, customPairs, allBuiltInPairs, logDailyVocab]
  );

  const todayLog = todayKey ? dailyLogs[todayKey] : undefined;
  const todayReportCount = todayLog
    ? todayLog.listening.length +
      todayLog.vocab.length +
      todayLog.speaking.length +
      todayLog.writing.length
    : 0;

  const dueReviewCount = useMemo(() => {
    if (!todayKey) return 0;
    return Object.values(ebbinghausMap).filter(
      (rec) => diffDaysBetweenKeys(todayKey, rec.nextReviewDate) <= 0
    ).length;
  }, [ebbinghausMap, todayKey]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5]">
      <RitualTimerBar
        todayWinCount={todayWins.length}
        todayReportCount={todayReportCount}
        streakDays={streakDays}
        syncStatus={syncStatus}
        onOpenSync={() => setSyncModalOpen(true)}
        onOpenReport={() => {
          setActiveTab("report");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenTrophy={() => handleOpenVault("words")}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-3.5 pt-4 pb-24 sm:px-6 sm:pt-5 md:pb-10">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as TabValue)}
          className="space-y-4"
        >
          {/* Calm 6-Tab Desktop Switcher */}
          <div className="hidden md:flex items-center justify-center">
            <TabsList className="h-auto w-fit gap-1 bg-stone-200/70 p-1">
              <TabsTrigger value="mastery" className="px-3 py-1.5 text-sm">
                <Flame className="h-3.5 w-3.5 text-teal-700" />
                一招吃透 ({MASTERY_WEAPONS.length})
              </TabsTrigger>
              <TabsTrigger value="spelling777" className="px-3 py-1.5 text-sm">
                <Headphones className="h-3.5 w-3.5 text-sky-700" />
                777听写 ({spelling777Memory.masteredIds.length})
              </TabsTrigger>
              <TabsTrigger value="review" className="px-3 py-1.5 text-sm">
                <Brain className="h-3.5 w-3.5 text-rose-600" />
                曲线复习
                {dueReviewCount > 0 ? (
                  <span className="ml-1 rounded-full bg-rose-600 px-1.5 py-0.2 text-[10px] font-bold text-white">
                    {dueReviewCount}
                  </span>
                ) : (
                  <span className="ml-0.5 text-xs text-slate-400">
                    ({Object.keys(ebbinghausMap).length})
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="report" className="px-3 py-1.5 text-sm">
                <ClipboardCheck className="h-3.5 w-3.5 text-emerald-700" />
                打卡单 ({todayReportCount})
              </TabsTrigger>
              <TabsTrigger value="arsenal" className="px-3 py-1.5 text-sm">
                <Award className="h-3.5 w-3.5 text-amber-600" />
                武器库 ({masteredWeaponIds.length})
              </TabsTrigger>
              <TabsTrigger value="library" className="px-3 py-1.5 text-sm">
                <Library className="h-3.5 w-3.5 text-indigo-700" />
                资料库
              </TabsTrigger>
            </TabsList>
          </div>

          {/* ==================== TAB 1: 一招吃透 (Default Home, Auto-Resumes Unmastered) ==================== */}
          <TabsContent value="mastery" className="mt-0">
            <MasteryEngine
              key={selectedWeaponId}
              selectedWeaponId={selectedWeaponId}
              onSelectWeaponId={handleSelectWeaponId}
              masteredWeaponIds={masteredWeaponIds}
              weaponMemory={weaponMemory}
              onRecordWeaponShell={recordWeaponShell}
              onSaveWeaponCustomSentence={saveWeaponCustomSentence}
              onMarkWeaponMastered={(weaponId) => {
                // Pin current weapon while completing so Stage 5 result card never gets unmounted by auto-resume
                setManualWeaponId(weaponId);
                markWeaponMastered(weaponId);
              }}
              onToggleWeaponMastered={toggleWeaponMastered}
              onSaveWritingEntry={saveWritingEntry}
              onAddWin={handleAddWin}
              onJumpToArsenal={() => setActiveTab("arsenal")}
              onJumpToReport={() => {
                setActiveTab("report");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onJumpToReview={() => {
                setActiveTab("review");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onLogListening={logDailyListening}
              onLogVocab={logDailyVocab}
              onLogSpeaking={logDailySpeaking}
              onLogWriting={logDailyWriting}
            />
          </TabsContent>

          {/* ==================== TAB 2: 777 听力拼写关 ==================== */}
          <TabsContent value="spelling777" className="mt-0">
            <Spelling777Arena
              key={`sp777-${spellingResetNonce}`}
              memory={spelling777Memory}
              initialDay={resumeState.last777Day ?? 3}
              initialScope={forcedSpellingScope ?? resumeState.last777Scope ?? "life"}
              onSaveResume={(day, scope) => {
                setForcedSpellingScope(undefined);
                updateResumeState({ last777Day: day, last777Scope: scope });
              }}
              onRecordAttempt={recordSpelling777Attempt}
              onAddWin={handleAddWin}
              onJumpToReport={() => {
                setActiveTab("report");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onJumpToReview={() => {
                setActiveTab("review");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </TabsContent>

          {/* ==================== TAB 3: 艾宾浩斯遗忘曲线复习 ==================== */}
          <TabsContent value="review" className="mt-0">
            <EbbinghausReview
              ebbinghausMap={ebbinghausMap}
              todayKey={todayKey}
              weaponMemory={weaponMemory}
              onCompleteReview={completeEbbinghausReview}
              onAddWin={handleAddWin}
              onJumpToMastery={() => setActiveTab("mastery")}
              onJumpTo777={() => setActiveTab("spelling777")}
            />
          </TabsContent>

          {/* ==================== TAB 4: 每日打卡单（截图发老师） ==================== */}
          <TabsContent value="report" className="mt-0">
            <DailyReportCard
              dailyLogs={dailyLogs}
              todayKey={todayKey}
              streakDays={streakDays}
              syncStatus={syncStatus}
              masteredWeaponCount={masteredWeaponIds.length}
              totalWeaponCount={MASTERY_WEAPONS.length}
              mastered777Count={spelling777Memory.masteredIds.length}
              total777Count={LISTENING_777_WORDS.length}
              missed777Count={spelling777Memory.missedIds.length}
              onJumpTo777Missed={handleJumpTo777Missed}
              onJumpToMastery={() => setActiveTab("mastery")}
              onJumpToWriting={() => {
                setLibrarySection("writing");
                setActiveTab("library");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onJumpToSpeaking={() => {
                setLibrarySection("speaking");
                setActiveTab("library");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onAppendSpeakingTake={appendSpeakingTake}
              onRateSpeakingTake={rateSpeakingTake}
            />
          </TabsContent>

          {/* ==================== TAB 4: 我的武器库 ==================== */}
          <TabsContent value="arsenal" className="mt-0">
            <WeaponArsenal
              masteredWeaponIds={masteredWeaponIds}
              weaponMemory={weaponMemory}
              onSelectWeaponToPractice={handleSelectWeaponToPractice}
              onQuickReviewWeapon={recordWeaponQuickReview}
              onOpenVault={handleOpenVault}
              savedWritingCount={writingHistory.length}
              seenWordCount={seenPairIds.length + customPairs.length}
            />
          </TabsContent>

          {/* ==================== TAB 5: 按需查资料库 ==================== */}
          <TabsContent value="library" className="mt-0 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[
                {
                  id: "writing" as const,
                  label: "顾家北 46 话题 & Simon 写作",
                  icon: Blocks,
                },
                {
                  id: "listening" as const,
                  label: "听力排雷 & 777词",
                  icon: Headphones,
                },
                {
                  id: "speaking" as const,
                  label: "真实口语（可录音）",
                  icon: Mic,
                },
                {
                  id: "roadmap" as const,
                  label: "每日时间表",
                  icon: Compass,
                },
              ].map((sec) => {
                const Icon = sec.icon;
                const active = librarySection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setLibrarySection(sec.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-stone-200 bg-white text-slate-600 hover:border-stone-300 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </div>

            {librarySection === "writing" && (
              <WritingLego
                onAddWin={handleAddWin}
                selectedEssayId={selectedEssayId}
                onSelectEssayId={setSelectedEssayId}
                writingDrafts={writingDrafts}
                onSetWritingDraft={setWritingDraft}
                onSaveWritingEntry={saveWritingEntry}
                writingHistoryCount={writingHistory.length}
                onOpenVault={handleOpenVault}
              />
            )}

            {librarySection === "listening" && (
              <ListeningLab
                onAddWin={handleAddWin}
                customPairs={customPairs}
                onAddCustomPair={addCustomPair}
                masteredPairIds={masteredPairIds}
                reviewPairIds={reviewPairIds}
                seenPairIds={seenPairIds}
                onMarkPairsSeen={markPairsSeen}
                onToggleMastered={handleToggleMasteredPairWithLog}
                onMarkPairForReview={handleMarkPairForReviewWithLog}
                listeningMemory={listeningMemory}
                onRecordListeningAttempt={handleRecordListeningTrap}
                onSaveWritingEntry={saveWritingEntry}
                onOpenVault={handleOpenVault}
              />
            )}

            {librarySection === "speaking" && (
              <SpeakingSandbox
                onAddWin={handleAddWin}
                speakingMemory={speakingMemory}
                onSetSpeakingNote={setSpeakingNote}
                onRecordSpeakingPractice={recordSpeakingPractice}
                onLogSpeaking={logDailySpeaking}
              />
            )}

            {librarySection === "roadmap" && (
              <ScheduleRoadmap
                energyMode={energyMode}
                onChangeEnergyMode={setEnergyMode}
                onJumpToTab={(tab) => {
                  if (tab === "daily") {
                    setActiveTab("mastery");
                  } else {
                    setLibrarySection(tab);
                  }
                }}
              />
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Clean 5-Button iPhone-Friendly Bottom Navigation */}
      <nav
        aria-label="主导航"
        className="fixed bottom-0 inset-x-0 z-30 border-t border-stone-200 bg-[#faf8f5]/95 backdrop-blur-md md:hidden pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5 gap-0.5 px-1.5 pt-1.5">
          {[
            {
              value: "mastery" as const,
              label: "一招吃透",
              icon: Flame,
              activeColor: "text-teal-700 bg-teal-50",
              badge: 0,
            },
            {
              value: "spelling777" as const,
              label: "777听写",
              icon: Headphones,
              activeColor: "text-sky-700 bg-sky-50",
              badge: 0,
            },
            {
              value: "review" as const,
              label: "曲线复习",
              icon: Brain,
              activeColor: "text-rose-700 bg-rose-50",
              badge: dueReviewCount,
            },
            {
              value: "arsenal" as const,
              label: "武器库",
              icon: Award,
              activeColor: "text-amber-700 bg-amber-50",
              badge: 0,
            },
            {
              value: "library" as const,
              label: "资料库",
              icon: Library,
              activeColor: "text-indigo-700 bg-indigo-50",
              badge: 0,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  setActiveTab(item.value);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 min-h-[46px] text-[10px] font-medium transition ${
                  active
                    ? item.activeColor
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute top-1 right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <SyncSettingsModal
        open={syncModalOpen}
        onOpenChange={setSyncModalOpen}
        syncStatus={syncStatus}
        syncCapabilities={syncCapabilities}
        hasSavedPassphrase={hasSavedPassphrase}
        todayKey={todayKey}
      />

      <TrophyDialog
        open={trophyOpen}
        onOpenChange={setTrophyOpen}
        activeVaultTab={vaultTab}
        onChangeVaultTab={setVaultTab}
        todayWins={todayWins}
        allWins={wins}
        streakDays={streakDays}
        onAddWin={handleAddWin}
        onRemoveWin={removeWin}
        customPairs={customPairs}
        seenPairIds={seenPairIds}
        masteredPairIds={masteredPairIds}
        reviewPairIds={reviewPairIds}
        onToggleMastered={handleToggleMasteredPairWithLog}
        writingHistory={writingHistory}
        onRemoveWritingEntry={removeWritingEntry}
        onJumpToEssay={handleJumpToEssay}
        listeningMemory={listeningMemory}
      />

      {toastMsg && (
        <div className="fixed bottom-20 md:bottom-5 right-4 left-4 sm:left-auto z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-medium text-white shadow-lg">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
