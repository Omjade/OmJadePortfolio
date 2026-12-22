// Applies pending database migrations to DATABASE_URL (Neon). Runs before each Vercel build,
// so preview and live databases are always up to date. Skips quietly when no database is set.
// Usage: node scripts/migrate.ts
import { Pool } from "@neondatabase/serverless";
import { migrations } from "../src/server/db/migrations.ts";

const url = process.env.DATABASE_URL;
if (!url) {
  console.log("migrate: DATABASE_URL not set, skipping (local builds use the embedded database)");
  process.exit(0);
}
const pool = new Pool({ connectionString: url });
const client = await pool.connect();
try {
  await client.query("CREATE TABLE IF NOT EXISTS _migrations (id text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
  const done = new Set((await client.query("SELECT id FROM _migrations")).rows.map((r: { id: string }) => r.id));
  for (const m of migrations) {
    if (done.has(m.id)) continue;
    await client.query("BEGIN");
    try {
      for (const s of m.statements) await client.query(s);
      await client.query("INSERT INTO _migrations (id) VALUES ($1)", [m.id]);
      await client.query("COMMIT");
      console.log(`migrate: applied ${m.id}`);
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    }
  }
  console.log("migrate: up to date");
} finally {
  client.release();
  await pool.end();
}
