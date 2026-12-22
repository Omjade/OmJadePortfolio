import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/server/db/client";
import { requireAdmin } from "@/server/admin";
import { importSkool } from "../actions";

export const dynamic = "force-dynamic";

export default async function Members({ searchParams }: { searchParams: Promise<{ rows?: string; added?: string; error?: string }> }) {
  await requireAdmin();
  const q = await searchParams;
  const db = await getDb();
  const rows = await db.select({ m: schema.members, p: schema.people }).from(schema.members).innerJoin(schema.people, eq(schema.members.personId, schema.people.id)).orderBy(desc(schema.members.importedAt)).limit(500);
  return (
    <>
      <h1>Members</h1>
      <section className="adm-panel">
        <h2>Import from Skool</h2>
        <p className="adm-muted">In Skool: Members, then Export. Choose the CSV file here. Importing again updates people and never duplicates them.</p>
        {q.rows && <p role="status" style={{ fontWeight: 600 }}>{q.rows} members read, {q.added} new.</p>}
        {q.error && <p role="alert" style={{ color: "#B42318", fontWeight: 600 }}>{q.error === "file" ? "Choose a CSV file under 5 MB." : "No email addresses were found in that file."}</p>}
        <form action={importSkool} className="adm-filters">
          <input type="file" name="file" accept=".csv,text/csv" required aria-label="Skool member CSV" />
          <button className="adm-btn">Import</button>
        </form>
      </section>
      <section className="adm-panel">
        <table>
          <thead><tr><th>Email</th><th>Name</th><th>Plan</th><th>Joined</th></tr></thead>
          <tbody>
            {rows.map(({ m, p }) => (<tr key={m.id}><td><Link href={`/admin/people/${p.id}`}>{p.email}</Link></td><td>{p.name}</td><td>{m.plan}</td><td className="adm-muted">{m.joinedAt ? new Date(m.joinedAt).toLocaleDateString("en-GB") : ""}</td></tr>))}
            {!rows.length && <tr><td colSpan={4} className="adm-muted">No members imported yet.</td></tr>}
          </tbody>
        </table>
      </section>
    </>
  );
}
