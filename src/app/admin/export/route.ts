import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf } from "@/server/admin";
import { csvCell } from "@/lib/csv";

export const dynamic = "force-dynamic";

// Spreadsheet export (CSV) of people with their lists, or of messages with ?what=messages. Opens in Excel or Google Sheets.
export async function GET(req: Request) {
  await requireAdmin();
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") || "").trim().toLowerCase();
  const list = u.searchParams.get("list") || "";
  const db = await getDb();
  const messages = u.searchParams.get("what") === "messages";
  const rows = rowsOf<Record<string, unknown>>(await db.execute(messages ? sql`
    SELECT m.created_at, p.name, p.email, m.topic, m.org, m.link, m.body message, m.status, m.page
    FROM messages m JOIN people p ON p.id = m.person_id ORDER BY m.created_at DESC` : sql`
    SELECT p.email, p.name, p.first_source, p.first_page, p.created_at,
      (SELECT string_agg(s.list || ' (' || s.status || ')', '; ') FROM subscriptions s WHERE s.person_id = p.id) lists,
      (SELECT count(*) FROM messages m WHERE m.person_id = p.id) messages,
      (SELECT count(*) FROM sales x WHERE x.person_id = p.id) sales,
      (SELECT count(*) FROM bookings b WHERE b.person_id = p.id) bookings
    FROM people p
    WHERE (${q} = '' OR lower(p.email) LIKE ${`%${q}%`} OR lower(coalesce(p.name,'')) LIKE ${`%${q}%`})
      AND (${list} = '' OR EXISTS (SELECT 1 FROM subscriptions s WHERE s.person_id = p.id AND s.list = ${list} AND s.status = 'active'))
    ORDER BY p.created_at DESC`));
  const cols = messages ? ["created_at", "name", "email", "topic", "org", "link", "message", "status", "page"] : ["email", "name", "first_source", "first_page", "created_at", "lists", "messages", "sales", "bookings"];
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  return new Response("\uFEFF" + csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="omjade-${messages ? "messages" : "people"}-${new Date().toISOString().slice(0, 10)}.csv"`, "cache-control": "no-store" },
  });
}
