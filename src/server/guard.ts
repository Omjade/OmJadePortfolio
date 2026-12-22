import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import type { DB } from "./db/client";

// Visitor's address, hashed: used for rate limits without storing the raw IP.
export function ipHash(headers: Headers): string {
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "local";
  return createHash("sha256").update(`${ip}|${process.env.SESSION_SECRET || "dev"}`).digest("hex").slice(0, 32);
}

// At most `limit` requests per `windowSec` per key. Stored in the database, so it works across servers.
export async function rateLimit(db: DB, key: string, limit = 8, windowSec = 600): Promise<boolean> {
  const rows = await db.execute<{ count: number }>(sql`
    INSERT INTO rate_limits (key, count, window_start) VALUES (${key}, 1, now())
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSec}) THEN 1 ELSE rate_limits.count + 1 END,
      window_start = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSec}) THEN now() ELSE rate_limits.window_start END
    RETURNING count`);
  const list = (rows as unknown as { rows?: { count: number }[] }).rows ?? (rows as unknown as { count: number }[]);
  return Number(list[0]?.count ?? 0) <= limit;
}

// Cloudflare Turnstile check. Skipped when no secret is configured (local development).
export async function humanCheck(token: string | undefined, headers: Headers): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(8000) });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    // If Cloudflare can't be reached, don't lose a real person's entry; the rate limit still applies.
    return true;
  }
}

// Constant-time comparison for webhook tokens and signatures. No secret set means nothing gets in.
export function secretOk(given: string | null | undefined, secret: string | undefined): boolean {
  if (!secret || !given) return false;
  const a = Buffer.from(given), b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Forms and statistics only accept requests made from the site itself. Browsers always send Origin on a POST.
export function sameSite(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); } catch { return false; }
}
