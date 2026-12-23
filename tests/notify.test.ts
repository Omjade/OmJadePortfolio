import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

it("emails Om about each new signup once, and about each message", async () => {
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("PGLITE_DIR", path.join(fs.mkdtempSync(path.join(os.tmpdir(), "omjade-notify-")), "db"));
  vi.stubEnv("KIT_API_KEY", "");
  vi.stubEnv("OWNER_EMAIL", "");
  vi.stubEnv("RESEND_API_KEY", "test");
  const sent: { to: string[]; subject: string; reply_to?: string }[] = [];
  vi.stubGlobal("fetch", vi.fn(async (_: string, init: RequestInit) => { sent.push(JSON.parse(String(init.body))); return Response.json({ id: "1" }); }));
  const { captureContact, captureSignup } = await import("@/server/capture");
  const { processOutbox } = await import("@/server/outbox");
  const signup = { email: "new@example.com", list: "weekly", source: "home-hero", page: "/" } as Parameters<typeof captureSignup>[0];
  await captureSignup(signup);
  await captureSignup(signup);
  await captureContact({ email: "new@example.com", name: "New Person", topic: "ai-project", message: "Hello there", source: "contact", page: "/contact" } as Parameters<typeof captureContact>[0]);
  await processOutbox();
  const toOm = sent.filter((m) => m.to[0] === "omjade2854@gmail.com");
  expect(toOm.map((m) => m.subject).sort()).toEqual(["New message: AI project from New Person", "New signup: new@example.com"]);
  expect(toOm.every((m) => m.reply_to === "new@example.com")).toBe(true);
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
}, 30_000);
