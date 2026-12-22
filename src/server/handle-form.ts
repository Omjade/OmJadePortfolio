import "server-only";
import { after, NextResponse, type NextRequest } from "next/server";
import type { z } from "zod";
import { firstError, type FormResult } from "@/lib/forms";
import { getDb } from "./db/client";
import { humanCheck, ipHash, rateLimit, sameSite, secretOk } from "./guard";
import { processOutbox, retryDue } from "./outbox";

// Shared path for every form: read, check, guard, save, respond, then deliver.
// JSON requests (from the page) get JSON; plain form posts (no JavaScript) get a redirect to /thanks.
export async function handleForm<S extends z.ZodTypeAny>(
  req: NextRequest,
  schema: S,
  name: string,
  save: (input: z.infer<S>) => Promise<{ message: string; queued: string[] }>,
) {
  const isJson = (req.headers.get("content-type") || "").includes("application/json");
  const reply = (r: FormResult, status = 200) => {
    if (isJson) return NextResponse.json(r, { status });
    const u = new URL("/thanks", req.url);
    u.searchParams.set(r.ok ? "form" : "error", r.ok ? name : String(status)); // a code, so a link can't put its own words on the page
    return NextResponse.redirect(u, 303);
  };

  if (!sameSite(req)) return reply({ ok: false, message: "Please send this form from omjade.com." }, 403);
  if (Number(req.headers.get("content-length") || 0) > 40_000) return reply({ ok: false, message: "That message is too long." }, 413);
  let raw: Record<string, unknown>;
  try {
    raw = isJson ? await req.json() : Object.fromEntries((await req.formData()).entries());
  } catch {
    return reply({ ok: false, message: "That didn't come through. Please try again." }, 400);
  }
  if (!isJson) raw.page = new URL(req.headers.get("referer") || req.url).pathname;

  // bots fill the hidden field: pretend success, store nothing
  if (typeof raw.fax === "string" && raw.fax.length > 0) return reply({ ok: true, message: "Thanks." });

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return reply({ ok: false, ...firstError(parsed.error) }, 422);

  try {
    const db = await getDb();
    if (!(await rateLimit(db, `${name}:${ipHash(req.headers)}`))) {
      return reply({ ok: false, message: "Too many tries from your connection. Please wait a few minutes." }, 429);
    }
    if (!(await humanCheck((parsed.data as { turnstile?: string }).turnstile, req.headers))) {
      return reply({ ok: false, message: "We couldn't confirm you're human. Please refresh the page and try again." }, 403);
    }
    const res = await save(parsed.data);
    after(async () => {
      if (res.queued.length) await processOutbox({ ids: res.queued }).catch((e) => console.error("[outbox] immediate run failed", e));
      await retryDue();
    });
    return reply({ ok: true, message: res.message });
  } catch (e) {
    console.error(`[form:${name}] could not save`, e);
    return reply({ ok: false, message: "Sorry, this didn't save. Please email omjade2854@gmail.com, or try again in a minute. Your text is still in the form." }, 503);
  }
}

export function requireCron(req: NextRequest): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret && process.env.NODE_ENV !== "production") return null;
  // No secret set in production means nobody gets in.
  if (!secretOk(req.headers.get("authorization"), secret && `Bearer ${secret}`)) return NextResponse.json({ ok: false }, { status: 401 });
  return null;
}
