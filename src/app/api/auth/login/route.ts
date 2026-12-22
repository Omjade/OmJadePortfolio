import { NextResponse, type NextRequest } from "next/server";
import { cookieOptions, createSession, SESSION_COOKIE } from "@/lib/session";
import { getDb, schema } from "@/server/db/client";
import { ipHash, rateLimit, sameSite } from "@/server/guard";
import { codeStep, passwordOk, signinReady } from "@/server/signin";

export async function POST(req: NextRequest) {
  const back = (error: string) => NextResponse.redirect(new URL(`/admin/login?error=${error}`, req.url), 303);
  if (!sameSite(req)) return back("wrong");
  if (!signinReady()) return back("setup");
  try {
    const db = await getDb();
    // Limited per network, never for everyone at once: a stranger's guesses can't lock Om out.
    if (!(await rateLimit(db, `signin:${ipHash(req.headers)}`, 6, 900))) return back("wait");
    const form = await req.formData();
    const password = String(form.get("password") ?? "").slice(0, 200);
    const step = codeStep(String(form.get("code") ?? "").slice(0, 12));
    // Both are always checked and the answer never says which one was wrong. Each code works once.
    const good = passwordOk(password) && step !== null && (await rateLimit(db, `signin-code:${step}`, 1, 600));
    await db.insert(schema.events).values({ kind: "admin", detail: good ? "allowed" : "refused", source: "password" });
    if (!good) return back("wrong");
    const res = NextResponse.redirect(new URL("/admin", req.url), 303);
    res.cookies.set(SESSION_COOKIE, await createSession(), cookieOptions);
    return res;
  } catch (e) {
    console.error("[admin] sign-in failed", e);
    return back("down");
  }
}
