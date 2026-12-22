import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";

// Admin sign-in: a password (stored only as a scrypt hash) and a 6-digit code from Om's phone.
// Nothing here depends on another company, so sign-in keeps working on its own.
// Make both values with: npm run admin:setup
export const signinReady = () => (process.env.NODE_ENV !== "production" || !!process.env.SESSION_SECRET) && /^scrypt:[\w-]{20,}:[\w-]{40,}$/.test(process.env.ADMIN_PASSWORD_HASH ?? "") && /^[A-Z2-7]{32,}$/.test(process.env.ADMIN_TOTP_SECRET ?? "");

export function passwordOk(given: string, stored = process.env.ADMIN_PASSWORD_HASH ?? ""): boolean {
  const [kind, salt, hash] = stored.split(":");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const want = Buffer.from(hash, "base64url");
  const got = scryptSync(given.normalize("NFKC"), Buffer.from(salt, "base64url"), 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return want.length === got.length && timingSafeEqual(want, got);
}

function base32(s: string): Buffer {
  let bits = 0, n = 0;
  const out: number[] = [];
  for (const c of s) {
    n = (n << 5) | "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(c);
    bits += 5;
    if (bits >= 8) { bits -= 8; out.push((n >> bits) & 255); n &= (1 << bits) - 1; }
  }
  return Buffer.from(out);
}

export function codeAt(step: number, secret: string): string {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(step));
  const h = createHmac("sha1", base32(secret)).update(msg).digest();
  const at = h[19] & 15;
  return String((h.readUInt32BE(at) & 0x7fffffff) % 1_000_000).padStart(6, "0");
}

// Returns the 30-second step the code belongs to, or null. One step either side allows for a phone clock that is slightly off.
export function codeStep(given: string, secret = process.env.ADMIN_TOTP_SECRET ?? "", now = Date.now()): number | null {
  const code = given.replace(/\s/g, "");
  if (!/^\d{6}$/.test(code) || !secret) return null;
  const step = Math.floor(now / 30_000);
  let found: number | null = null;
  for (const s of [step - 1, step, step + 1]) if (timingSafeEqual(Buffer.from(codeAt(s, secret)), Buffer.from(code))) found = s;
  return found;
}
