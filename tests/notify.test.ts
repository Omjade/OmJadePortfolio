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
  const sent: { from: string; to: string[]; subject: string; reply_to?: string; html: string }[] = [];
  vi.stubGlobal("fetch", vi.fn(async (_: string, init: RequestInit) => { sent.push(JSON.parse(String(init.body))); return Response.json({ id: "1" }); }));
  const { captureContact, captureSignup } = await import("@/server/capture");
  const { processOutbox } = await import("@/server/outbox");
  const signup = { email: "new@example.com", list: "weekly", source: "home-hero", page: "/" } as Parameters<typeof captureSignup>[0];
  await captureSignup(signup);
  await captureSignup(signup);
  await captureContact({ email: "new@example.com", name: "New Person", topic: "ai-project", message: "Hello <b>there</b>", d_budget: "Under $1,000", source: "contact", page: "/contact" } as Parameters<typeof captureContact>[0]);
  await processOutbox();
  const toOm = sent.filter((m) => m.to[0] === "omjade2854@gmail.com");
  expect(toOm.map((m) => m.subject).sort()).toEqual(["New message: AI project from New Person", "New signup: new@example.com"]);
  expect(toOm.every((m) => m.reply_to === "new@example.com")).toBe(true);
  const mail = toOm.find((m) => m.subject.startsWith("New message"))!.html;
  for (const x of ["New Person", "new@example.com", "AI project", "Hello &lt;b&gt;there&lt;/b&gt;", "/contact", "Under $1,000"]) expect(mail).toContain(x);
  expect(sent.every((m) => m.html.startsWith("<!doctype html>"))).toBe(true);

  await captureContact({ email: "victim@example.com", name: "Win at spam.example", topic: "ai-project", message: "Buy now at spam.example", source: "labs-contact", page: "/labs/contact" } as Parameters<typeof captureContact>[0]);
  sent.length = 0;
  await processOutbox();
  const visitor = sent.find((m) => m.to[0] === "victim@example.com")!;
  expect(JSON.stringify(visitor)).not.toContain("spam.example"); // the form can't be used to send adverts
  expect(sent.map((m) => m.from)).toEqual(Array(2).fill("Jade AI Labs <hello@omjade.com>"));
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
}, 30_000);
