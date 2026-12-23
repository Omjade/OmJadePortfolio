import { desc, inArray } from "drizzle-orm";
import { getDb, schema } from "@/server/db/client";
import { requireAdmin, when } from "@/server/admin";
import { retryDelivery } from "../actions";

export const dynamic = "force-dynamic";

export default async function Deliveries() {
  await requireAdmin();
  const db = await getDb();
  const rows = await db.select().from(schema.outbox).where(inArray(schema.outbox.status, ["failed", "pending"])).orderBy(desc(schema.outbox.createdAt)).limit(200);
  const recent = await db.select().from(schema.outbox).where(inArray(schema.outbox.status, ["sent", "skipped"])).orderBy(desc(schema.outbox.createdAt)).limit(30);
  return (
    <>
      <h1>Deliveries</h1>
      <p className="adm-muted" style={{ margin: 0 }}>Emails and list updates are saved first and sent after. Failed ones retry automatically 5 times, then wait here. Skipped means the service has no key yet (see Setup).</p>
      <section className="adm-panel">
        <h2>Waiting or failed</h2>
        <table>
          <thead><tr><th>Created</th><th>Kind</th><th>Status</th><th>Attempts</th><th>Last error</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="adm-muted">{when(r.createdAt)}</td>
                <td>{r.kind}</td>
                <td><span className={`adm-tag${r.status === "failed" ? " red" : ""}`}>{r.status}</span></td>
                <td>{r.attempts}</td>
                <td className="adm-muted adm-msg">{r.lastError}</td>
                <td>{r.status === "failed" && (<form action={retryDelivery}><input type="hidden" name="id" value={r.id} /><button className="adm-btn">Retry</button></form>)}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="adm-muted">Nothing waiting or failed.</td></tr>}
          </tbody>
        </table>
      </section>
      <section className="adm-panel">
        <h2>Recently done</h2>
        <table>
          <tbody>{recent.map((r) => (<tr key={r.id}><td className="adm-muted">{when(r.sentAt)}</td><td>{r.kind}</td><td><span className={`adm-tag${r.status === "skipped" ? " off" : ""}`}>{r.status}</span></td><td className="adm-muted">{r.lastError}</td></tr>))}
            {!recent.length && <tr><td className="adm-muted">Nothing sent yet.</td></tr>}</tbody>
        </table>
      </section>
    </>
  );
}
