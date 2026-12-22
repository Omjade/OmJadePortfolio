import { NextResponse, type NextRequest } from "next/server";
import { adminEmail, cookieOptions, createSession, SESSION_COOKIE } from "@/lib/session";

// Step 2: Google sends Om back. Only a verified Google account with ADMIN_EMAIL gets a session.
export async function GET(req: NextRequest) {
  const fail = (e: string) => NextResponse.redirect(new URL(`/admin/login?error=${e}`, req.url));
  const url = new URL(req.url);
  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  if (!state || !code || state !== req.cookies.get("oj_oauth_state")?.value) return fail("state");
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: new URL("/api/auth/google/callback", req.url).toString(),
        grant_type: "authorization_code",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!tokenRes.ok) return fail("token");
    const { access_token } = (await tokenRes.json()) as { access_token?: string };
    const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${access_token}` }, signal: AbortSignal.timeout(10_000) });
    const info = (await infoRes.json()) as { email?: string; email_verified?: boolean };
    if (!info.email_verified || info.email?.toLowerCase() !== adminEmail()) return fail("not-allowed");
    const res = NextResponse.redirect(new URL("/admin", req.url));
    res.cookies.set(SESSION_COOKIE, await createSession(adminEmail()), cookieOptions);
    res.cookies.delete("oj_oauth_state");
    return res;
  } catch {
    return fail("google-unreachable");
  }
}
