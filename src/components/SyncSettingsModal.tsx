"use client";

import { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  CloudCheck,
  CloudOff,
  KeyRound,
  RefreshCw,
  Download,
  Upload,
  Eye,
  EyeOff,
  Sparkles,
  Copy,
  Check,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  connectSyncPassphrase,
  disconnectSyncPassphrase,
  exportStudyBackupJson,
  importStudyBackupJson,
  syncCloudNow,
  type CloudSyncStatus,
  type SyncCapabilitiesState,
} from "@/lib/use-flow-store";

interface SyncSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  syncStatus: CloudSyncStatus;
  syncCapabilities: SyncCapabilitiesState;
  hasSavedPassphrase: boolean;
  todayKey: string;
}

function generateStrongPassphrase(): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  let part1 = "";
  let part2 = "";
  for (let i = 0; i < 5; i++) {
    part1 += alphabet[bytes[i] % alphabet.length];
    part2 += alphabet[bytes[i + 5] % alphabet.length];
  }
  return `ielts-${part1}-${part2}`;
}

export function SyncSettingsModal({
  open,
  onOpenChange,
  syncStatus,
  syncCapabilities,
  hasSavedPassphrase,
  todayKey,
}: SyncSettingsModalProps) {
  const [passphraseInput, setPassphraseInput] = useState("");
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copiedPass, setCopiedPass] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleConnectPassphrase = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passphraseInput.trim();
    if (!trimmed) {
      setFeedback({ type: "error", text: "请先输入你的专属同步口令。" });
      return;
    }
    if (
      !syncCapabilities.passphraseLocked &&
      trimmed.length < syncCapabilities.minPassphraseLength
    ) {
      setFeedback({
        type: "error",
        text: `同步口令至少需要 ${syncCapabilities.minPassphraseLength} 位字符，建议点“随机生成”。`,
      });
      return;
    }

    setBusy(true);
    setFeedback(null);
    const res = await connectSyncPassphrase(trimmed);
    setBusy(false);

    if (res.ok) {
      setFeedback({
        type: "success",
        text: res.mergedFromCloud
          ? "口令验证通过！已自动拉取云端进度并与本机数据合并。"
          : "口令绑定成功！当前设备的全部学习进度已上传至云端，去另一台设备输入同一口令即可同步。",
      });
      setPassphraseInput("");
    } else {
      setFeedback({
        type: "error",
        text: res.error ?? "同步口令验证失败，请检查后重试。",
      });
    }
  };

  const handleManualSync = async () => {
    setBusy(true);
    setFeedback(null);
    const res = await syncCloudNow();
    setBusy(false);
    if (res.ok) {
      setFeedback({
        type: "success",
        text: "已完成双向同步，当前是云端与本机的最新合并进度。",
      });
    } else {
      setFeedback({
        type: "error",
        text: res.error ?? "同步失败，请稍后重试。",
      });
    }
  };

  const handleDisconnect = () => {
    disconnectSyncPassphrase();
    setFeedback({
      type: "success",
      text: "已退出当前设备的同步口令（本机已学记录均完整保留）。",
    });
  };

  const handleGenerate = () => {
    const code = generateStrongPassphrase();
    setPassphraseInput(code);
    setShowPassphrase(true);
    setFeedback(null);
  };

  const handleCopyInput = async () => {
    if (!passphraseInput.trim()) return;
    try {
      await navigator.clipboard.writeText(passphraseInput.trim());
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleExportJson = () => {
    const content = exportStudyBackupJson();
    const blob = new Blob([content], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ielts-flow-backup-${todayKey || "latest"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setFeedback({
      type: "success",
      text: "已导出完整进度备份（含777听写、遗忘曲线、武器库与打卡单），可直接导入到 Vercel 公开版或另一台设备。",
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setFeedback(null);
    try {
      const text = await file.text();
      const res = await importStudyBackupJson(text);
      if (res.ok && res.stats) {
        setFeedback({
          type: "success",
          text: `导入合并成功！当前共保留 ${res.stats.weapons} 招武器、${res.stats.words777} 个 777 听写词、${res.stats.reviewItems} 条曲线复习记录、${res.stats.days} 天打卡记录。`,
        });
      } else {
        setFeedback({
          type: "error",
          text: res.error ?? "备份文件导入失败。",
        });
      }
    } finally {
      setBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const isSynced = syncStatus === "synced" || syncStatus === "saving";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-2xl border-stone-200 bg-[#faf8f5] p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-slate-900">
            {isSynced ? (
              <CloudCheck className="h-5 w-5 text-teal-600" />
            ) : (
              <KeyRound className="h-5 w-5 text-amber-600" />
            )}
            跨设备云同步与进度备份
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-slate-500">
            免登录即可在任意设备打开练习；绑定专属同步口令或导出 JSON 备份，让 iPhone 与电脑进度无缝衔接。
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-4">
          {/* Status Summary Card */}
          <div className="rounded-xl border border-stone-200 bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                当前同步模式
              </span>
              {isSynced ? (
                <Badge className="bg-teal-600 text-white hover:bg-teal-600">
                  {syncStatus === "saving" ? "同步中..." : "云端已连接"}
                </Badge>
              ) : syncCapabilities.cloudConfigured ? (
                <Badge
                  variant="outline"
                  className="border-amber-300 bg-amber-50 text-amber-800"
                >
                  待输入同步口令
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="border-stone-300 bg-stone-50 text-slate-600"
                >
                  纯本地浏览器存储
                </Badge>
              )}
            </div>

            {syncCapabilities.authMode === "cursor" ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                当前通过 Cursor 登录态自动云同步。如果你准备迁移到免登录的 Vercel 公开部署版本，可以先点下方
                <strong className="text-slate-800">「导出进度备份」</strong>
                ，再在新网址里一键导入，所有学习记录完整保留。
              </p>
            ) : syncCapabilities.cloudConfigured ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {isSynced
                  ? "你的专属同步口令已生效！每次刷题、听写或遗忘曲线复习都会自动同步到云端数据库。"
                  : syncCapabilities.passphraseLocked
                    ? "当前站点已开启主人专属口令保护（SYNC_PASSPHRASE），输入你配置的口令即可在手机和电脑间同步。"
                    : "无需注册账号，只需在手机和电脑上输入同一个「专属同步口令」（8位以上），进度就会自动合并同步。"}
              </p>
            ) : (
              <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                <p className="flex items-center gap-1.5 font-medium text-slate-700">
                  <CloudOff className="h-3.5 w-3.5 text-slate-400" />
                  未配置云端数据库（开箱即用模式）
                </p>
                <p>
                  你的所有学习进度都会自动保存在当前设备浏览器里。如需跨设备自动同步，在 Vercel 项目环境变量中添加免费 Postgres 的{" "}
                  <code className="rounded bg-stone-100 px-1 py-0.5 text-[11px] text-slate-800">
                    DATABASE_URL
                  </code>{" "}
                  即可自动解锁口令云同步。
                </p>
              </div>
            )}
          </div>

          {/* Passphrase Panel (Standalone / Vercel / GitHub) */}
          {syncCapabilities.authMode === "passphrase" &&
            syncCapabilities.cloudConfigured && (
              <div className="rounded-xl border border-teal-200/80 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-teal-600" />
                    专属同步口令
                  </div>
                  {!syncCapabilities.passphraseLocked && !hasSavedPassphrase && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleGenerate}
                      className="h-7 px-2 text-xs text-teal-700 hover:bg-teal-50"
                    >
                      <Sparkles className="mr-1 h-3.5 w-3.5" />
                      随机生成口令
                    </Button>
                  )}
                </div>

                {hasSavedPassphrase && isSynced ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleManualSync}
                      disabled={busy}
                      className="bg-teal-700 text-white hover:bg-teal-800"
                    >
                      <RefreshCw
                        className={`mr-1.5 h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`}
                      />
                      立即双向同步
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleDisconnect}
                      disabled={busy}
                      className="border-stone-200 text-slate-600 hover:text-rose-700"
                    >
                      <LogOut className="mr-1.5 h-3.5 w-3.5" />
                      退出当前口令
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleConnectPassphrase} className="space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="relative flex-1">
                        <Input
                          type={showPassphrase ? "text" : "password"}
                          value={passphraseInput}
                          onChange={(e) => setPassphraseInput(e.target.value)}
                          placeholder={
                            syncCapabilities.passphraseLocked
                              ? "输入你设置的 SYNC_PASSPHRASE 口令"
                              : `输入至少 ${syncCapabilities.minPassphraseLength} 位专属口令（如 ielts-75-xxxx）`
                          }
                          autoComplete="off"
                          className="pr-9 bg-stone-50/70 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassphrase((v) => !v)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                          aria-label={showPassphrase ? "隐藏口令" : "显示口令"}
                        >
                          {showPassphrase ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      {passphraseInput.trim() && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleCopyInput}
                          className="h-9 w-9 shrink-0 border-stone-200"
                          title="复制口令以便粘贴到手机"
                        >
                          {copiedPass ? (
                            <Check className="h-4 w-4 text-teal-600" />
                          ) : (
                            <Copy className="h-4 w-4 text-slate-600" />
                          )}
                        </Button>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={busy}
                      className="w-full bg-teal-700 text-white hover:bg-teal-800"
                    >
                      {busy ? "正在验证并合并进度..." : "绑定口令并立即同步"}
                    </Button>
                    <p className="text-[11px] leading-relaxed text-slate-500">
                      口令在服务端经不可逆哈希（scrypt）加密隔离，仅用于关联你的学习进度空间；本机和云端数据会智能合并，不会覆盖丢失。
                    </p>
                  </form>
                )}
              </div>
            )}

          {/* Cursor Manual Sync Button */}
          {syncCapabilities.authMode === "cursor" && isSynced && (
            <div className="flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleManualSync}
                disabled={busy}
                className="border-teal-200 text-teal-800 hover:bg-teal-50"
              >
                <RefreshCw
                  className={`mr-1.5 h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`}
                />
                立即同步云端
              </Button>
            </div>
          )}

          {/* Universal JSON Backup / Migration */}
          <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2.5">
            <div className="text-sm font-semibold text-slate-900">
              进度一键迁移与本地备份（JSON）
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              不管有没有配置数据库，都可以随时把「一招吃透、777 听写、遗忘曲线复习表、每日打卡单」完整导出为一个 JSON 文件，在另一台设备或新部署的 Vercel 站点里无损合并恢复。
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExportJson}
                className="border-stone-300 bg-stone-50/70 text-slate-800 hover:bg-stone-100"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                导出全部进度 (.json)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={busy}
                onClick={() => fileInputRef.current?.click()}
                className="border-teal-200 bg-teal-50/60 text-teal-900 hover:bg-teal-100"
              >
                <Upload className="mr-1.5 h-3.5 w-3.5" />
                导入备份合并恢复
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
          </div>

          {feedback && (
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                feedback.type === "success"
                  ? "border border-teal-200 bg-teal-50 text-teal-900"
                  : "border border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
