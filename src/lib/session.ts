import { createHash } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";

// Signed admin session cookie. Used by proxy.ts and by every admin page and action.
export const SESSION_COOKIE = "oj_admin";
const ttl = 60 * 60 * 12; // 12 hours

function key() {
  const s = process.env.SESSION_SECRET;
  if (!s) {
    if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
    return new TextEncoder().encode("dev-only-secret-not-for-production-use-0000");
  }
  return new TextEncoder().encode(s);
}

// Ties a session to the current password and phone key: change either and every device is signed out.
const version = () => {
  const { ADMIN_PASSWORD_HASH: a, ADMIN_TOTP_SECRET: b } = process.env;
  return a && b ? createHash("sha256").update(`${a}|${b}`).digest("hex").slice(0, 24) : null;
};

export async function createSession() {
  const v = version();
  if (!v) throw new Error("Admin sign-in is not set up");
  return new SignJWT({ v }).setProtectedHeader({ alg: "HS256" }).setSubject("owner").setIssuedAt().setExpirationTime(`${ttl}s`).sign(key());
}

export async function readSession(token: string | undefined): Promise<{ owner: true } | null> {
  const v = version();
  if (!token || !v) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"], subject: "owner" });
    return payload.v === v ? { owner: true } : null;
  } catch {
    return null;
  }
}

export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: ttl };
