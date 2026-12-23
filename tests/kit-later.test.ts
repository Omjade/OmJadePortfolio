import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

it("sends earlier signups to Kit once its key is set, but not deleted or unsubscribed people", async () => {
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("KIT_API_KEY", "");
  vi.stubEnv("PGLITE_DIR", path.join(fs.mkdtempSync(path.join(os.tmpdir(), "omjade-kit-")), "db"));
  const { getDb, schema } = await import("@/server/db/client");
  const { enqueue, processOutbox, queueSkippedSignups } = await import("@/server/outbox");
  const db = await getDb();
  for (const [email, status] of [["stay@example.com", "active"], ["left@example.com", "unsubscribed"], ["deleted@example.com", ""]]) {
    if (status) {
      const [p] = await db.insert(schema.people).values({ email }).returning();
      await db.insert(schema.subscriptions).values({ personId: p.id, list: "weekly", status });
    }
    await enqueue(db, "kit.subscribe", { email, list: "weekly" });
  }
  expect((await processOutbox()).skipped).toBe(3);
  await queueSkippedSignups();
  expect((await processOutbox()).sent).toBe(0); // still no key

  vi.stubEnv("KIT_API_KEY", "test");
  const sent: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
    if (url.endsWith("/v4/subscribers")) sent.push(JSON.parse(String(init.body)).email_address);
    return Response.json({ tag: { id: 1 } });
  }));
  await queueSkippedSignups();
  expect((await processOutbox()).sent).toBe(1);
  expect(sent).toEqual(["stay@example.com"]);
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
}, 30_000);
