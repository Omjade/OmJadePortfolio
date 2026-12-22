import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/server/db/client";
import { requireAdmin } from "@/server/admin";
import { deletePerson } from "../../actions";

export const dynamic = "force-dynamic";

export default async function Person({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const db = await getDb();
  const [p] = await db.select().from(schema.people).where(eq(schema.people.id, id));
  if (!p) notFound();
  const [subs, msgs, bks, sls, mem, evs, cons] = await Promise.all([
    db.select().from(schema.subscriptions).where(eq(schema.subscriptions.personId, id)),
    db.select().from(schema.messages).where(eq(schema.messages.personId, id)).orderBy(desc(schema.messages.createdAt)),
    db.select().from(schema.bookings).where(eq(schema.bookings.personId, id)),
    db.select().from(schema.sales).where(eq(schema.sales.personId, id)),
    db.select().from(schema.members).where(eq(schema.members.personId, id)),
    db.select().from(schema.events).where(eq(schema.events.personId, id)).orderBy(desc(schema.events.createdAt)).limit(100),
    db.select().from(schema.consents).where(eq(schema.consents.personId, id)),
  ]);
  const d = (x: Date | null) => (x ? new Date(x).toLocaleString("en-GB") : "");
  return (
    <>
      <div>
        <h1>{p.email}</h1>
        <p className="adm-muted" style={{ margin: "6px 0 0" }}>{p.name ?? "No name"} · first seen {d(p.createdAt)} via {p.firstSource ?? "unknown"} on {p.firstPage ?? "?"}</p>
      </div>
      <section className="adm-panel">
        <h2>Lists</h2>
        {subs.map((s) => (<span key={s.id} className={`adm-tag${s.status === "active" ? "" : " off"}`}>{s.list} ({s.status})</span>))}
        {!subs.length && <span className="adm-muted">Not on any list.</span>}
        {mem.map((m) => (<span key={m.id} className="adm-tag">Skool member{m.plan ? `: ${m.plan}` : ""}</span>))}
      </section>
      {!!msgs.length && (
        <section className="adm-panel">
          <h2>Messages</h2>
          {msgs.map((m) => (<div key={m.id} style={{ padding: "10px 0", borderTop: "1px solid #F0F0EC" }}><span className={`adm-tag${m.status === "new" ? " red" : ""}`}>{m.status}</span><b>{m.topic}</b> <span className="adm-muted">{d(m.createdAt)}</span><p className="adm-msg">{m.body}</p></div>))}
        </section>
      )}
      {(!!bks.length || !!sls.length) && (
        <section className="adm-panel">
          <h2>Bookings and sales</h2>
          {bks.map((b) => (<p key={b.id}>Audit {b.eventType ?? ""} on {d(b.startsAt)} ({b.status})</p>))}
          {sls.map((s) => (<p key={s.id}>{s.product}: {(s.amountCents / 100).toFixed(2)} {s.currency} ({s.status}) {d(s.createdAt)}</p>))}
        </section>
      )}
      <section className="adm-panel">
        <h2>History</h2>
        <table>
          <tbody>{evs.map((e) => (<tr key={e.id}><td className="adm-muted">{d(e.createdAt)}</td><td><span className="adm-tag">{e.kind}</span>{e.detail}</td><td className="adm-muted">{[e.source, e.page].filter(Boolean).join(" · ")}</td></tr>))}</tbody>
        </table>
      </section>
      <section className="adm-panel">
        <h2>Consent records</h2>
        {cons.map((c) => (<p key={c.id} className="adm-muted" style={{ margin: "4px 0" }}>{d(c.createdAt)} on {c.page}: “{c.text}”</p>))}
      </section>
      <section className="adm-panel">
        <h2>Delete this person</h2>
        <p className="adm-muted">Removes the person and all their records here. Delete them in Kit as well. Type DELETE to confirm.</p>
        <form action={deletePerson} className="adm-filters">
          <input type="hidden" name="id" value={p.id} />
          <input type="search" name="confirm" placeholder="DELETE" aria-label="Type DELETE to confirm" autoComplete="off" />
          <button className="adm-btn danger">Delete permanently</button>
        </form>
      </section>
    </>
  );
}
