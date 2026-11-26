import { sql } from "@/lib/db";
import { resolveStudyOwner } from "@/lib/sync-auth";

const NO_STORE_HEADERS = {
  "cache-control": "private, no-store",
};

const MAX_STATE_BYTES = 2 * 1024 * 1024;

export async function GET(request: Request) {
  const owner = await resolveStudyOwner(request);
  if (!owner.ok) {
    return Response.json(
      { error: owner.error, code: owner.code },
      { status: owner.status, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const rows = await sql<{
      state_json: Record<string, unknown>;
      updated_at: string;
    }>(
      "select state_json, updated_at from user_study_state where user_sub = $1",
      [owner.ownerKey]
    );
    const row = rows[0];
    return Response.json(
      {
        state: row?.state_json ?? null,
        updatedAt: row?.updated_at ?? null,
        mode: owner.mode,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return Response.json(
      { error: "Failed to load study state" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request: Request) {
  const owner = await resolveStudyOwner(request);
  if (!owner.ok) {
    return Response.json(
      { error: owner.error, code: owner.code },
      { status: owner.status, headers: NO_STORE_HEADERS }
    );
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return Response.json(
      { error: "Invalid request body" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (rawText.length > MAX_STATE_BYTES) {
    return Response.json(
      { error: "State payload too large" },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return Response.json(
      { error: "Invalid JSON" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const state =
    parsed &&
    typeof parsed === "object" &&
    "state" in parsed &&
    typeof (parsed as { state: unknown }).state === "object" &&
    (parsed as { state: unknown }).state !== null &&
    !Array.isArray((parsed as { state: unknown }).state)
      ? (parsed as { state: Record<string, unknown> }).state
      : null;

  if (!state) {
    return Response.json(
      { error: "Missing state object" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const serialized = JSON.stringify(state);
    await sql(
      `insert into user_study_state (user_sub, state_json, updated_at)
       values ($1, $2::jsonb, now())
       on conflict (user_sub)
       do update set state_json = excluded.state_json, updated_at = now()`,
      [owner.ownerKey, serialized]
    );
    return Response.json(
      { ok: true, updatedAt: new Date().toISOString(), mode: owner.mode },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return Response.json(
      { error: "Failed to save study state" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
