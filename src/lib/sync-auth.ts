import { createHash, scryptSync, timingSafeEqual } from "node:crypto";
import { requireIdentity } from "../../cursor/identity";
import { isPersistentDatabaseConfigured } from "@/lib/db";

export type SyncAuthMode = "cursor" | "passphrase";

export interface SyncCapabilities {
  authMode: SyncAuthMode;
  cloudConfigured: boolean;
  passphraseLocked: boolean;
  minPassphraseLength: number;
}

export type OwnerResolution =
  | {
      ok: true;
      ownerKey: string;
      mode: SyncAuthMode;
    }
  | {
      ok: false;
      status: number;
      code:
        | "unauthorized"
        | "forbidden"
        | "database_not_configured"
        | "passphrase_required"
        | "passphrase_too_short"
        | "invalid_passphrase";
      error: string;
    };

export function isCursorHosted(): boolean {
  return Boolean(process.env.CURSOR_APP_ID?.trim());
}

export function getSyncCapabilities(): SyncCapabilities {
  const cursorHosted = isCursorHosted();
  const passphraseLocked =
    !cursorHosted && Boolean(process.env.SYNC_PASSPHRASE?.trim());
  return {
    authMode: cursorHosted ? "cursor" : "passphrase",
    cloudConfigured: isPersistentDatabaseConfigured(),
    passphraseLocked,
    minPassphraseLength: passphraseLocked ? 6 : 8,
  };
}

function sha256Buffer(input: string): Buffer {
  return createHash("sha256").update(input, "utf8").digest();
}

function deriveVaultKey(prefix: "owner" | "vault", passphrase: string): string {
  const salt =
    process.env.SYNC_PASSPHRASE_SALT?.trim() || "ielts-flow-studio-vault-v1";
  const digest = scryptSync(passphrase, salt, 32).toString("hex");
  return `${prefix}:${digest}`;
}

export async function resolveStudyOwner(
  request: Request
): Promise<OwnerResolution> {
  // 1) Cursor-hosted apps always authenticate strictly via Cursor's signed identity header.
  if (isCursorHosted()) {
    const identity = await requireIdentity(request);
    if (identity instanceof Response) {
      return {
        ok: false,
        status: identity.status,
        code: identity.status === 403 ? "forbidden" : "unauthorized",
        error: "Cursor authentication required",
      };
    }
    if (identity.kind !== "person") {
      return {
        ok: false,
        status: 403,
        code: "forbidden",
        error: "Person identity required",
      };
    }
    const ownerKey =
      identity.stage === "preview" ? `preview:${identity.sub}` : identity.sub;
    return { ok: true, ownerKey, mode: "cursor" };
  }

  // 2) Standalone / Vercel / GitHub deployment: no Cursor login needed; use sync passphrase.
  if (!isPersistentDatabaseConfigured()) {
    return {
      ok: false,
      status: 503,
      code: "database_not_configured",
      error: "未配置云端数据库，当前以本地浏览器存储运行。",
    };
  }

  const rawPassphrase = request.headers.get("x-sync-passphrase")?.trim() ?? "";
  if (!rawPassphrase) {
    return {
      ok: false,
      status: 401,
      code: "passphrase_required",
      error: "请输入专属同步口令以开启跨设备云同步。",
    };
  }

  if (rawPassphrase.length > 128) {
    return {
      ok: false,
      status: 400,
      code: "invalid_passphrase",
      error: "同步口令长度不能超过 128 位。",
    };
  }

  const configuredOwnerPassphrase = process.env.SYNC_PASSPHRASE?.trim() ?? "";
  if (configuredOwnerPassphrase !== "") {
    const matched = timingSafeEqual(
      sha256Buffer(rawPassphrase),
      sha256Buffer(configuredOwnerPassphrase)
    );
    if (!matched) {
      return {
        ok: false,
        status: 401,
        code: "invalid_passphrase",
        error: "同步口令不正确，请检查后再试。",
      };
    }
    return {
      ok: true,
      ownerKey: deriveVaultKey("owner", configuredOwnerPassphrase),
      mode: "passphrase",
    };
  }

  if (rawPassphrase.length < 8) {
    return {
      ok: false,
      status: 400,
      code: "passphrase_too_short",
      error: "为了保护学习数据，公开部署下同步口令至少需要 8 位字符。",
    };
  }

  return {
    ok: true,
    ownerKey: deriveVaultKey("vault", rawPassphrase),
    mode: "passphrase",
  };
}
