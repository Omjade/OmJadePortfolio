import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";

// Step 1 of Google sign-in: send Om to Google with a one-time state value.
export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return NextResponse.redirect(new URL("/admin/login?error=google-not-configured", req.url));
  const state = randomBytes(24).toString("hex");
  const redirect = new URL("/api/auth/google/callback", req.url).toString();
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({ client_id: clientId, redirect_uri: redirect, response_type: "code", scope: "openid email", state, prompt: "select_account" }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set("oj_oauth_state", state, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 600 });
  return res;
}
