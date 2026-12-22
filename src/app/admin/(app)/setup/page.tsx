import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";
import { requireAdmin, rowsOf } from "@/server/admin";
import { services } from "@/server/services";

export const dynamic = "force-dynamic";

export default async function Setup() {
  const me = await requireAdmin();
  const db = await getDb();
  const signins = rowsOf<{ detail: string; created_at: string }>(await db.execute(sql`SELECT detail, created_at FROM events WHERE kind = 'admin' ORDER BY created_at DESC LIMIT 15`));
  return (
    <>
      <h1>Setup and security</h1>
      <section className="adm-panel">
        <h2>Connected services</h2>
        <table>
          <thead><tr><th>Service</th><th>Status</th><th>What it does</th></tr></thead>
          <tbody>{services().map((s) => <tr key={s.name}><td><b>{s.name}</b></td><td><span className={`adm-tag${s.ok ? "" : s.need ? " red" : " wait"}`}>{s.ok ? "✓ Connected" : s.need ? "! Needed" : "Optional"}</span></td><td>{s.does}</td></tr>)}</tbody>
        </table>
        <p className="adm-muted">Keys are added in Vercel under Settings, Environment Variables. Never paste a key in a chat or in the code.</p>
      </section>
      <section className="adm-panel">
        <h2>Who can open this dashboard</h2>
        <p>Only the Google account <b>{me.email}</b>. Every other account is refused, and each sign-in ends after 12 hours. Turn on 2-step verification for that Google account: it is the key to everything here.</p>
        <table>
          <thead><tr><th>When</th><th>Sign-in</th></tr></thead>
          <tbody>
            {signins.map((s, i) => <tr key={i}><td className="adm-muted">{new Date(s.created_at).toLocaleString("en-GB", { timeZone: "Asia/Kolkata" })}</td><td><span className={`adm-tag${s.detail === "refused" ? " red" : ""}`}>{s.detail === "refused" ? "! Refused: another account" : "✓ Allowed"}</span></td></tr>)}
            {!signins.length && <tr><td colSpan={2} className="adm-muted">No Google sign-ins yet.</td></tr>}
          </tbody>
        </table>
      </section>
    </>
  );
}
