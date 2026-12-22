import { NextResponse, type NextRequest } from "next/server";
import { adminEmail, cookieOptions, createSession, devLoginAllowed, SESSION_COOKIE } from "@/lib/session";

// Local development only (ADMIN_DEV_LOGIN=1, never in production): sign in without Google.
export async function POST(req: NextRequest) {
  if (!devLoginAllowed()) return NextResponse.json({ ok: false }, { status: 404 });
  const res = NextResponse.redirect(new URL("/admin", req.url), 303);
  res.cookies.set(SESSION_COOKIE, await createSession(adminEmail()), cookieOptions);
  return res;
}
