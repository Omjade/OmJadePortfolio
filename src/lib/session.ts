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

export async function createSession(email: string) {
  return new SignJWT({ email }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${ttl}s`).sign(key());
}

export async function readSession(token: string | undefined): Promise<{ email: string } | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    const email = String(payload.email || "");
    return email && email === adminEmail() ? { email } : null;
  } catch {
    return null;
  }
}

export const adminEmail = () => (process.env.ADMIN_EMAIL || "omjade2854@gmail.com").toLowerCase();
export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: ttl };
export const devLoginAllowed = () => process.env.NODE_ENV !== "production" && process.env.ADMIN_DEV_LOGIN === "1";
