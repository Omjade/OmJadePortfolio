import "server-only";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";
import { migrations } from "./migrations";

export type DB = PgDatabase<PgQueryResultHKT, typeof schema>;

type Holder = { db?: Promise<DB> };
const g = globalThis as unknown as { __ojdb?: Holder };
const holder: Holder = (g.__ojdb ??= {});

async function create(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  if (url) {
    // Live and preview: Neon over WebSockets, which supports real transactions.
    const { Pool } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-serverless");
    return drizzle(new Pool({ connectionString: url }), { schema }) as unknown as DB;
  }
  if (process.env.NODE_ENV === "production" && process.env.VERCEL) {
    throw new Error("DATABASE_URL is not set");
  }
  // Local: an embedded Postgres stored in .data/ (git-ignored). Migrations run on first use.
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const dir = process.env.PGLITE_DIR || ".data/pglite";
  const { mkdirSync } = await import("node:fs");
  mkdirSync(dir, { recursive: true });
  const { lockFolder } = await import("./lock");
  lockFolder(dir);
  const client = new PGlite(dir);
  await client.exec("CREATE TABLE IF NOT EXISTS _migrations (id text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
  const done = new Set((await client.query<{ id: string }>("SELECT id FROM _migrations")).rows.map((r) => r.id));
  for (const m of migrations) {
    if (done.has(m.id)) continue;
    await client.transaction(async (tx) => {
      for (const s of m.statements) await tx.exec(s);
      await tx.query("INSERT INTO _migrations (id) VALUES ($1)", [m.id]);
    });
  }
  return drizzle(client, { schema }) as unknown as DB;
}

export function getDb(): Promise<DB> {
  if (!holder.db) {
    holder.db = create().catch((e) => {
      holder.db = undefined; // let the next request try again
      throw e;
    });
  }
  return holder.db;
}

export { schema };
