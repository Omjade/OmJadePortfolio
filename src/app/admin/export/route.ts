import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf } from "@/server/admin";
import { csvCell } from "@/lib/csv";

export const dynamic = "force-dynamic";

// Spreadsheet export (CSV) of people with their lists. Opens in Excel or Google Sheets.
export async function GET(req: Request) {
  await requireAdmin();
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") || "").trim().toLowerCase();
  const list = u.searchParams.get("list") || "";
  const db = await getDb();
  const rows = rowsOf<Record<string, unknown>>(await db.execute(sql`
    SELECT p.email, p.name, p.first_source, p.first_page, p.created_at,
      (SELECT string_agg(s.list || ' (' || s.status || ')', '; ') FROM subscriptions s WHERE s.person_id = p.id) lists,
      (SELECT count(*) FROM messages m WHERE m.person_id = p.id) messages,
      (SELECT count(*) FROM sales x WHERE x.person_id = p.id) sales,
      (SELECT count(*) FROM bookings b WHERE b.person_id = p.id) bookings
    FROM people p
    WHERE (${q} = '' OR lower(p.email) LIKE ${`%${q}%`} OR lower(coalesce(p.name,'')) LIKE ${`%${q}%`})
      AND (${list} = '' OR EXISTS (SELECT 1 FROM subscriptions s WHERE s.person_id = p.id AND s.list = ${list} AND s.status = 'active'))
    ORDER BY p.created_at DESC`));
  const cols = ["email", "name", "first_source", "first_page", "created_at", "lists", "messages", "sales", "bookings"];
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  return new Response("\uFEFF" + csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="omjade-people-${new Date().toISOString().slice(0, 10)}.csv"`, "cache-control": "no-store" },
  });
}
