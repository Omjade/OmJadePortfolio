import Link from "next/link";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf } from "@/server/admin";
import { lists } from "@/lib/forms";

export const dynamic = "force-dynamic";

type Row = { id: string; email: string; name: string | null; first_source: string | null; created_at: string; subs: string | null; msgs: number; sales: number; bookings: number; member: boolean };

export default async function People({ searchParams }: { searchParams: Promise<{ q?: string; list?: string; deleted?: string }> }) {
  await requireAdmin();
  const { q = "", list = "", deleted } = await searchParams;
  const db = await getDb();
  const like = `%${q.trim().toLowerCase()}%`;
  const rows = rowsOf<Row>(await db.execute(sql`
    SELECT p.id, p.email, p.name, p.first_source, p.created_at,
      (SELECT string_agg(s.list || ':' || s.status, ',') FROM subscriptions s WHERE s.person_id = p.id) subs,
      (SELECT count(*)::int FROM messages m WHERE m.person_id = p.id) msgs,
      (SELECT count(*)::int FROM sales x WHERE x.person_id = p.id) sales,
      (SELECT count(*)::int FROM bookings b WHERE b.person_id = p.id) bookings,
      EXISTS (SELECT 1 FROM members mb WHERE mb.person_id = p.id) member
    FROM people p
    WHERE (${q} = '' OR lower(p.email) LIKE ${like} OR lower(coalesce(p.name,'')) LIKE ${like})
      AND (${list} = '' OR EXISTS (SELECT 1 FROM subscriptions s WHERE s.person_id = p.id AND s.list = ${list} AND s.status = 'active'))
    ORDER BY p.created_at DESC LIMIT 500`));
  return (
    <>
      <h1>People</h1>
      {deleted && <p role="status" style={{ margin: 0, fontWeight: 600 }}>Person deleted. Remember to delete them in Kit too.</p>}
      <form className="adm-filters" method="get">
        <input type="search" name="q" defaultValue={q} placeholder="Search email or name" aria-label="Search people" />
        <select name="list" defaultValue={list} aria-label="Filter by list">
          <option value="">All lists</option>
          {lists.map((l) => (<option key={l} value={l}>{l}</option>))}
        </select>
        <button className="adm-btn">Filter</button>
        <a className="adm-btn light" href={`/admin/export?${new URLSearchParams({ q, list })}`}>Export these</a>
        <span className="adm-muted">{rows.length} shown</span>
      </form>
      <section className="adm-panel">
        <table>
          <thead><tr><th>Email</th><th>Name</th><th>Lists</th><th>Activity</th><th>First form</th><th>Joined</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td><Link href={`/admin/people/${r.id}`}>{r.email}</Link></td>
                <td>{r.name ?? ""}</td>
                <td>{(r.subs ?? "").split(",").filter(Boolean).map((s) => { const [l, st] = s.split(":"); return <span key={s} className={`adm-tag${st === "active" ? "" : " off"}`}>{l}</span>; })}</td>
                <td className="adm-muted">{[r.msgs && `${r.msgs} msg`, r.sales && `${r.sales} sale`, r.bookings && `${r.bookings} booking`, r.member && "member"].filter(Boolean).join(" · ")}</td>
                <td className="adm-muted">{r.first_source}</td>
                <td className="adm-muted">{new Date(r.created_at).toLocaleDateString("en-GB")}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="adm-muted">Nobody matches.</td></tr>}
          </tbody>
        </table>
      </section>
    </>
  );
}
