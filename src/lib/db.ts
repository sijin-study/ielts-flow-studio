import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

function resolveDatabaseUrl(): string {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    ""
  );
}

export function isPersistentDatabaseConfigured(): boolean {
  if (resolveDatabaseUrl() !== "") return true;
  // On Vercel serverless without an external Postgres URL, in-memory PGlite is ephemeral.
  if (process.env.VERCEL?.trim()) return false;
  return true;
}

export function hasExternalPostgresUrl(): boolean {
  return resolveDatabaseUrl() !== "";
}

let pool: pg.Pool | undefined;
let schemaEnsured: Promise<void> | undefined;
let local: Promise<PGlite> | undefined;

async function ensurePostgresSchema(activePool: pg.Pool): Promise<void> {
  await activePool.query(`
    create table if not exists user_study_state (
      user_sub text primary key,
      state_json jsonb not null default '{}'::jsonb,
      updated_at timestamptz not null default now()
    )
  `);
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const databaseUrl = resolveDatabaseUrl();
  if (databaseUrl !== "") {
    pool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    schemaEnsured ??= ensurePostgresSchema(pool).catch((error: unknown) => {
      schemaEnsured = undefined;
      throw error;
    });
    await schemaEnsured;
    return (await pool.query(text, params)).rows as T[];
  }
  local ??= startLocal().catch((error: unknown) => {
    local = undefined;
    throw error;
  });
  return (await (await local).query<T>(text, params)).rows;
}

async function startLocal(): Promise<PGlite> {
  const db = new PGlite();
  const files = (await readdir("migrations").catch(() => []))
    .filter((f) => f.endsWith(".sql"))
    .sort();
  for (const file of files) {
    await db.exec(await readFile(`migrations/${file}`, "utf8"));
  }
  return db;
}
