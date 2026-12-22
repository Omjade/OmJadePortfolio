import { randomBytes, scryptSync } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { codeAt, codeStep, passwordOk, signinReady } from "@/server/signin";
import { createSession, readSession } from "@/lib/session";

const rfc = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"; // the published RFC 6238 test key
const hashOf = (p: string) => { const s = randomBytes(16); return `scrypt:${s.toString("base64url")}:${scryptSync(p, s, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString("base64url")}`; };
afterEach(() => vi.unstubAllEnvs());

describe("admin sign-in", () => {
  it("matches the published authenticator codes", () => {
    expect(codeAt(Math.floor(59 / 30), rfc)).toBe("287082");
    expect(codeAt(Math.floor(1111111109 / 30), rfc)).toBe("081804");
    expect(codeAt(Math.floor(20000000000 / 30), rfc)).toBe("353130");
  });
  it("takes a current code and refuses old, wrong or empty ones", () => {
    const now = 1111111109_000;
    expect(codeStep("081 804", rfc, now)).toBe(Math.floor(1111111109 / 30));
    expect(codeStep("081804", rfc, now + 120_000)).toBeNull();
    for (const bad of ["", "000000", "abcdef", "0818040"]) expect(codeStep(bad, rfc, now)).toBeNull();
    expect(codeStep("081804", "", now)).toBeNull();
  });
  it("takes only the right password, and none when nothing is set", () => {
    const h = hashOf("correct horse battery");
    expect(passwordOk("correct horse battery", h)).toBe(true);
    for (const bad of ["", "correct horse batterY"]) expect(passwordOk(bad, h)).toBe(false);
    expect(passwordOk("", "")).toBe(false);
  });
  it("stays closed without setup, and a new password ends old sessions", async () => {
    vi.stubEnv("ADMIN_PASSWORD_HASH", ""); vi.stubEnv("ADMIN_TOTP_SECRET", "");
    expect(signinReady()).toBe(false);
    await expect(createSession()).rejects.toThrow();
    vi.stubEnv("ADMIN_PASSWORD_HASH", hashOf("first password here")); vi.stubEnv("ADMIN_TOTP_SECRET", rfc);
    expect(signinReady()).toBe(true);
    const token = await createSession();
    expect(await readSession(token)).toEqual({ owner: true });
    expect(await readSession(token.slice(0, -3) + "abc")).toBeNull();
    vi.stubEnv("ADMIN_PASSWORD_HASH", hashOf("second password here"));
    expect(await readSession(token)).toBeNull();
  });
});
