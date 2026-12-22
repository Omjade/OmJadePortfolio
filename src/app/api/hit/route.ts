import { after, type NextRequest } from "next/server";
import { getDb, schema } from "@/server/db/client";
import { retryDue } from "@/server/outbox";
import { ipHash, rateLimit, sameSite } from "@/server/guard";
import { readSession, SESSION_COOKIE } from "@/lib/session";
import { areaOf, channelOf, cleanHost, cleanPath, cleanTag, deviceOf, isBot } from "@/lib/visit";

// Counts a page view or a click on an outside link. Stores no cookie, visitor ID or IP address.
export async function POST(req: NextRequest) {
  const done = new Response(null, { status: 204 });
  const ua = req.headers.get("user-agent") || "";
  if (!sameSite(req) || isBot(ua) || req.headers.get("sec-gpc") === "1" || Number(req.headers.get("content-length") || 0) > 2000) return done;
  const text = await req.text().catch(() => "");
  if (text.length > 2000) return done;
  let b: Record<string, unknown> | null;
  try { b = JSON.parse(text); } catch { return done; }
  if (!b || typeof b !== "object") return done;
  const path = cleanPath(b.path);
  const kind = b.kind === "click" ? "click" : "view";
  const target = kind === "click" ? cleanTag(b.target) : null;
  if (!path || (kind === "click" && !target)) return done;
  if (await readSession(req.cookies.get(SESSION_COOKIE)?.value)) return done; // Om's own visits don't count
  const country = req.headers.get("x-vercel-ip-country") || "";
  const host = cleanHost(b.ref), medium = cleanTag(b.medium), entry = kind === "view" && b.entry === true;
  const row = {
    kind, path, area: areaOf(path), target, entry,
    channel: entry ? channelOf(host, medium) : null,
    referrer: entry && host ? host : null,
    campaign: entry ? cleanTag(b.campaign) || cleanTag(b.source) || null : null,
    country: /^[A-Z]{2}$/.test(country) ? country : null,
    device: deviceOf(ua),
  };
  const key = `hit:${ipHash(req.headers)}`;
  after(async () => {
    try {
      const db = await getDb();
      if (await rateLimit(db, key, 120, 60)) await db.insert(schema.visits).values(row);
    } catch (e) {
      console.error("[hit] not saved", e);
    }
    await retryDue();
  });
  return done;
}
