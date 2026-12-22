import { NextResponse, type NextRequest } from "next/server";
import { eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/server/db/client";
import { secretOk } from "@/server/guard";

// Kit calls this when someone unsubscribes or bounces, so /admin always matches Kit.
// Set up two Kit webhooks: ...?event=unsubscribe&token=SECRET and ...?event=bounce&token=SECRET
export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  if (!secretOk(url.searchParams.get("token"), process.env.KIT_WEBHOOK_SECRET)) return NextResponse.json({ ok: false }, { status: 401 });
  const event = url.searchParams.get("event") === "bounce" ? "bounce" : "unsubscribe";
  const body = (await req.json().catch(() => null)) as { subscriber?: { email_address?: string } } | null;
  const email = body?.subscriber?.email_address?.trim().toLowerCase();
  if (!email) return NextResponse.json({ ok: false, error: "no email" }, { status: 400 });
  const db = await getDb();
  const [person] = await db.select({ id: schema.people.id }).from(schema.people).where(eq(schema.people.email, email));
  if (!person) return NextResponse.json({ ok: true, note: "unknown email" });
  await db.update(schema.subscriptions).set({ status: event === "bounce" ? "bounced" : "unsubscribed", updatedAt: sql`now()` }).where(eq(schema.subscriptions.personId, person.id));
  await db.insert(schema.events).values({ personId: person.id, kind: event, source: "kit" });
  return NextResponse.json({ ok: true });
}
