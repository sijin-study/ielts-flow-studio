import { connection } from "next/server";
import { getSyncCapabilities } from "@/lib/sync-auth";

const NO_STORE_HEADERS = {
  "cache-control": "no-store",
};

export async function GET() {
  await connection();
  return Response.json(getSyncCapabilities(), { headers: NO_STORE_HEADERS });
}
