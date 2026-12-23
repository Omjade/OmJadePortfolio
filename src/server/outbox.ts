import "server-only";
import { and, eq, inArray, lte, sql } from "drizzle-orm";
import { getDb, schema, type DB } from "./db/client";
import { kitSubscribe, type Delivery } from "./integrations/kit";
import { sendMail } from "./integrations/mail";
import type { MailView } from "./integrations/mail-template";
import { site } from "@/lib/site";

const { outbox } = schema;

export type OutboxKind = "kit.subscribe" | "mail.notify" | "mail.confirm" | "mail.alert" | "mail.summary";
type Payload = Record<string, unknown>;

// Wait before retry n (1-based): 1 min, 5 min, 30 min, 2 h, 12 h. After 6 attempts it is marked failed.
const BACKOFF_MIN = [1, 5, 30, 120, 720];
const MAX_ATTEMPTS = 6;

async function deliver(kind: string, p: Payload): Promise<Delivery> {
  switch (kind) {
    case "kit.subscribe":
      return kitSubscribe({ email: String(p.email), name: (p.name as string) ?? null, list: String(p.list), source: p.source as string });
    case "mail.notify":
    case "mail.alert":
    case "mail.summary":
      return sendMail({ to: process.env.OWNER_EMAIL || site.email, subject: String(p.subject), text: String(p.text), view: p.view as MailView | undefined, replyTo: p.replyTo as string | undefined });
    case "mail.confirm":
      return sendMail({ to: String(p.to), subject: String(p.subject), text: String(p.text), view: p.view as MailView | undefined, replyTo: process.env.OWNER_EMAIL || site.email });
    default:
      throw new Error(`unknown outbox kind ${kind}`);
  }
}

// Sends due deliveries (or the given ids). Safe to run often and from several places.
export async function processOutbox(opts: { ids?: string[]; limit?: number } = {}) {
  const db = await getDb();
  const due = await db
    .select()
    .from(outbox)
    .where(opts.ids?.length ? and(inArray(outbox.id, opts.ids), eq(outbox.status, "pending")) : and(eq(outbox.status, "pending"), lte(outbox.nextAttemptAt, sql`now()`)))
    .limit(opts.limit ?? 50);
  const result = { sent: 0, skipped: 0, retried: 0, failed: 0 };
  for (const item of due) {
    // claim it, so two runners never send the same item twice
    const claimed = await db
      .update(outbox)
      .set({ attempts: item.attempts + 1, nextAttemptAt: sql`now() + interval '10 minutes'` })
      .where(and(eq(outbox.id, item.id), eq(outbox.status, "pending"), eq(outbox.attempts, item.attempts)))
      .returning({ id: outbox.id });
    if (!claimed.length) continue;
    try {
      const d = await deliver(item.kind, item.payload as Payload);
      await db.update(outbox).set({ status: d.status, sentAt: sql`now()`, lastError: d.note ?? null }).where(eq(outbox.id, item.id));
      result[d.status === "sent" ? "sent" : "skipped"]++;
    } catch (e) {
      const attempts = item.attempts + 1;
      const msg = e instanceof Error ? e.message : String(e);
      if (attempts >= MAX_ATTEMPTS) {
        await db.update(outbox).set({ status: "failed", lastError: msg }).where(eq(outbox.id, item.id));
        result.failed++;
        if (item.kind !== "mail.alert") {
          await enqueue(db, "mail.alert", { subject: `Delivery failed: ${item.kind}`, text: `A delivery failed ${attempts} times and needs a look in /admin.\n\nKind: ${item.kind}\nError: ${msg}` }, `alert-${item.id}`);
        }
        console.error(`[outbox] failed for good: ${item.kind} ${item.id}: ${msg}`);
      } else {
        const wait = BACKOFF_MIN[Math.min(attempts - 1, BACKOFF_MIN.length - 1)];
        await db.update(outbox).set({ lastError: msg, nextAttemptAt: sql`now() + make_interval(mins => ${wait})` }).where(eq(outbox.id, item.id));
        result.retried++;
      }
    }
  }
  return result;
}

// Retries what is due, at most every 5 minutes per server. Called after page views and forms,
// so retries stay quick without a frequent scheduled job.
let lastRetry = 0;
export async function retryDue() {
  if (Date.now() - lastRetry < 5 * 60_000) return;
  lastRetry = Date.now();
  await processOutbox({ limit: 10 }).catch((e) => console.error("[outbox] retry run failed", e));
}

export async function enqueue(db: Pick<DB, "insert">, kind: OutboxKind, payload: Payload, dedupeKey?: string) {
  const rows = await db
    .insert(outbox)
    .values({ kind, payload, dedupeKey: dedupeKey ?? null })
    .onConflictDoNothing({ target: outbox.dedupeKey })
    .returning({ id: outbox.id });
  return rows[0]?.id as string | undefined;
}

// Signups from before Kit was connected were skipped. Once the key is set, they are sent too.
export async function queueSkippedSignups() {
  if (!process.env.KIT_API_KEY) return;
  const db = await getDb();
  await db.update(outbox).set({ status: "pending", attempts: 0, nextAttemptAt: sql`now()` }).where(and(eq(outbox.kind, "kit.subscribe"), eq(outbox.status, "skipped"),
    sql`EXISTS (SELECT 1 FROM people p JOIN subscriptions s ON s.person_id = p.id WHERE p.email = ${outbox.payload}->>'email' AND s.list = ${outbox.payload}->>'list' AND s.status = 'active')`));
}

export async function retryFailed(id: string) {
  const db = await getDb();
  await db.update(outbox).set({ status: "pending", attempts: 0, nextAttemptAt: sql`now()` }).where(and(eq(outbox.id, id), eq(outbox.status, "failed")));
}
