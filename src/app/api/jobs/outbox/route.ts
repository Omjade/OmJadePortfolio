import { NextResponse, type NextRequest } from "next/server";
import { processOutbox, queueSkippedSignups } from "@/server/outbox";
import { requireCron } from "@/server/handle-form";

export const dynamic = "force-dynamic";

// Vercel Cron, once a day (the free plan allows no more): a safety net for quiet days.
// Normal retries run from site traffic, see retryDue in src/server/outbox.ts.
export async function GET(req: NextRequest) {
  const denied = requireCron(req);
  if (denied) return denied;
  await queueSkippedSignups();
  return NextResponse.json({ ok: true, ...(await processOutbox({ limit: 100 })) });
}
