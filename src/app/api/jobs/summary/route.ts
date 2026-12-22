import { NextResponse, type NextRequest } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { enqueue, processOutbox } from "@/server/outbox";
import { requireCron } from "@/server/handle-form";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

// Vercel Cron, daily: one email to Om with the last 24 hours.
export async function GET(req: NextRequest) {
  const denied = requireCron(req);
  if (denied) return denied;
  const db = await getDb();
  const res = await db.execute<{ k: string; n: number }>(sql`
    SELECT 'signups' AS k, count(*)::int AS n FROM events WHERE kind = 'signup' AND created_at > now() - interval '1 day'
    UNION ALL SELECT 'messages', count(*)::int FROM messages WHERE created_at > now() - interval '1 day'
    UNION ALL SELECT 'unanswered', count(*)::int FROM messages WHERE status = 'new'
    UNION ALL SELECT 'bookings', count(*)::int FROM bookings WHERE created_at > now() - interval '1 day'
    UNION ALL SELECT 'sales', count(*)::int FROM sales WHERE created_at > now() - interval '1 day'
    UNION ALL SELECT 'unsubscribes', count(*)::int FROM events WHERE kind IN ('unsubscribe','bounce') AND created_at > now() - interval '1 day'
    UNION ALL SELECT 'visits', count(*)::int FROM visits WHERE entry AND created_at > now() - interval '1 day'
    UNION ALL SELECT 'failed', count(*)::int FROM outbox WHERE status = 'failed'`);
  const rows = ((res as unknown as { rows?: { k: string; n: number }[] }).rows ?? (res as unknown as { k: string; n: number }[]));
  const n = Object.fromEntries(rows.map((r) => [r.k, Number(r.n)]));
  const day = new Date().toISOString().slice(0, 10);
  const text = [
    `Last 24 hours on omjade.com (${day})`,
    "",
    `Visits: ${n.visits}`,
    `New signups: ${n.signups}`,
    `New messages: ${n.messages} (unanswered in total: ${n.unanswered})`,
    `Audit bookings: ${n.bookings}`,
    `Sales: ${n.sales}`,
    `Unsubscribes and bounces: ${n.unsubscribes}`,
    `Failed deliveries waiting for you: ${n.failed}`,
    "",
    `Open the dashboard: ${site.productionUrl}/admin/analysis`,
  ].join("\n");
  // Keep only as long as the privacy page says.
  await db.execute(sql`DELETE FROM messages WHERE created_at < now() - interval '2 years'`);
  await db.execute(sql`DELETE FROM visits WHERE created_at < now() - interval '14 months'`);
  await db.execute(sql`DELETE FROM rate_limits WHERE window_start < now() - interval '1 day'`);
  const id = await enqueue(db, "mail.summary", { subject: `omjade.com daily: ${n.signups} signups, ${n.messages} messages`, text }, `summary-${day}`);
  if (id) await processOutbox({ ids: [id] });
  return NextResponse.json({ ok: true, ...n });
}
