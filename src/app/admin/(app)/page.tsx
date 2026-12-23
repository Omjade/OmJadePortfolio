import Link from "next/link";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf, when } from "@/server/admin";

export const dynamic = "force-dynamic";

export default async function Overview() {
  await requireAdmin();
  const db = await getDb();
  const counts = rowsOf<{ k: string; n: number }>(await db.execute(sql`
    SELECT 'people' k, count(*)::int n FROM people
    UNION ALL SELECT 'signups7', count(*)::int FROM events WHERE kind='signup' AND created_at > now() - interval '7 days'
    UNION ALL SELECT 'unanswered', count(*)::int FROM messages WHERE status='new'
    UNION ALL SELECT 'bookings', count(*)::int FROM bookings
    UNION ALL SELECT 'sales', count(*)::int FROM sales WHERE status='paid'
    UNION ALL SELECT 'members', count(*)::int FROM members
    UNION ALL SELECT 'failed', count(*)::int FROM outbox WHERE status='failed'
    UNION ALL SELECT 'pending', count(*)::int FROM outbox WHERE status='pending'`));
  const n = Object.fromEntries(counts.map((r) => [r.k, Number(r.n)]));
  const lists = rowsOf<{ list: string; active: number; total: number }>(await db.execute(sql`
    SELECT list, count(*) FILTER (WHERE status='active')::int active, count(*)::int total FROM subscriptions GROUP BY list ORDER BY active DESC`));
  const sources = rowsOf<{ source: string; n: number }>(await db.execute(sql`
    SELECT coalesce(source,'unknown') source, count(*)::int n FROM events WHERE kind='signup' AND created_at > now() - interval '30 days' GROUP BY 1 ORDER BY n DESC LIMIT 12`));
  const recent = rowsOf<{ kind: string; detail: string | null; source: string | null; page: string | null; created_at: string; email: string | null; person_id: string | null }>(await db.execute(sql`
    SELECT e.kind, e.detail, e.source, e.page, e.created_at, p.email, p.id person_id FROM events e LEFT JOIN people p ON p.id = e.person_id WHERE e.kind <> 'admin' ORDER BY e.created_at DESC LIMIT 20`));
  const cards: [string, number, string, boolean?][] = [
    ["People", n.people, "one per email"],
    ["Signups", n.signups7, "last 7 days"],
    ["Unanswered", n.unanswered, "messages", n.unanswered > 0],
    ["Bookings", n.bookings, "audits"],
    ["Sales", n.sales, "Gumroad"],
    ["Members", n.members, "Skool"],
    ["Failed", n.failed, "deliveries", n.failed > 0],
    ["Waiting", n.pending, "to send"],
  ];
  return (
    <>
      <h1>Overview</h1>
      <div className="adm-cards">
        {cards.map(([label, value, sub, warn]) => (
          <div key={label} className={`adm-card${warn ? " warn" : ""}`}>
            <span>{label}</span>
            <b>{value ?? 0}</b>
            <span>{sub}</span>
          </div>
        ))}
      </div>
      <div className="adm-cards" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
        <section className="adm-panel">
          <h2>Email lists</h2>
          <table>
            <thead><tr><th>List</th><th>Active</th><th>All time</th></tr></thead>
            <tbody>
              {lists.map((l) => (<tr key={l.list}><td>{l.list}</td><td>{l.active}</td><td>{l.total}</td></tr>))}
              {!lists.length && <tr><td colSpan={3} className="adm-muted">No signups yet.</td></tr>}
            </tbody>
          </table>
        </section>
        <section className="adm-panel">
          <h2>Signups by form, last 30 days</h2>
          <table>
            <thead><tr><th>Form</th><th>Signups</th></tr></thead>
            <tbody>
              {sources.map((s) => (<tr key={s.source}><td>{s.source}</td><td>{s.n}</td></tr>))}
              {!sources.length && <tr><td colSpan={2} className="adm-muted">No signups yet.</td></tr>}
            </tbody>
          </table>
        </section>
      </div>
      <section className="adm-panel">
        <h2>Latest activity</h2>
        <table>
          <thead><tr><th>When</th><th>What</th><th>Who</th><th>From</th></tr></thead>
          <tbody>
            {recent.map((r, i) => (
              <tr key={i}>
                <td className="adm-muted">{when(r.created_at)}</td>
                <td><span className="adm-tag">{r.kind}</span>{r.detail}</td>
                <td>{r.person_id ? <Link href={`/admin/people/${r.person_id}`}>{r.email}</Link> : "-"}</td>
                <td className="adm-muted">{[r.source, r.page].filter(Boolean).join(" · ")}</td>
              </tr>
            ))}
            {!recent.length && <tr><td colSpan={4} className="adm-muted">Nothing yet. Signups, messages, bookings and sales appear here.</td></tr>}
          </tbody>
        </table>
      </section>
    </>
  );
}
