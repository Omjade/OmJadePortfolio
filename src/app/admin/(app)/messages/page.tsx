import { brandOf, replyLink } from "@/server/integrations/mail-template";
import Link from "next/link";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf, when } from "@/server/admin";
import { markReplied } from "../actions";

export const dynamic = "force-dynamic";

export default async function Messages({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  await requireAdmin();
  const { all } = await searchParams;
  const db = await getDb();
  const rows = rowsOf<{ id: string; topic: string; body: string; status: string; created_at: string; page: string | null; source: string | null; email: string; name: string | null; person_id: string }>(await db.execute(sql`
    SELECT m.id, m.topic, m.body, m.status, m.created_at, m.page, m.source, p.email, p.name, p.id person_id
    FROM messages m JOIN people p ON p.id = m.person_id
    WHERE (${all ?? ""} = '1' OR m.status = 'new') ORDER BY m.created_at DESC LIMIT 300`));
  return (
    <>
      <h1>Messages</h1>
      <div className="adm-filters">
        <Link className={`adm-btn${all ? " light" : ""}`} href="/admin/messages">Unanswered</Link>
        <Link className={`adm-btn${all ? "" : " light"}`} href="/admin/messages?all=1">All</Link>
        <a className="adm-btn light" href="/admin/export?what=messages">Export to a spreadsheet</a>
      </div>
      <section className="adm-panel">
        <table>
          <thead><tr><th>When</th><th>From</th><th>Topic</th><th>Message</th><th></th></tr></thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td className="adm-muted">{when(m.created_at)}</td>
                <td><Link href={`/admin/people/${m.person_id}`}>{m.name ?? m.email}</Link><div className="adm-muted">{m.email}</div></td>
                <td><span className={`adm-tag${m.status === "new" ? " red" : ""}`}>{m.topic}</span></td>
                <td className="adm-msg">{m.body}</td>
                <td>
                  <form action={markReplied}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="replied" value={m.status === "new" ? "1" : "0"} />
                    <button className={`adm-btn${m.status === "new" ? "" : " light"}`}>{m.status === "new" ? "Mark replied" : "Mark unanswered"}</button>
                  </form>
                  <a className="adm-muted" href={replyLink(m.email, m.name, brandOf(m.source ?? "", m.page ?? ""))}>Reply by email</a>
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="adm-muted">All caught up.</td></tr>}
          </tbody>
        </table>
      </section>
    </>
  );
}
