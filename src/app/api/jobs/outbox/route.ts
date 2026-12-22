import { NextResponse, type NextRequest } from "next/server";
import { processOutbox } from "@/server/outbox";
import { requireCron } from "@/server/handle-form";

export const dynamic = "force-dynamic";

// Vercel Cron, every 5 minutes: retries deliveries that are due.
export async function GET(req: NextRequest) {
  const denied = requireCron(req);
  if (denied) return denied;
  return NextResponse.json({ ok: true, ...(await processOutbox({ limit: 100 })) });
}
