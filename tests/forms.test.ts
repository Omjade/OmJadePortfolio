import { describe, expect, it } from "vitest";
import { contactSchema, subscribeSchema } from "@/lib/forms";

describe("subscribe form", () => {
  it("accepts a normal signup and tidies the email", () => {
    const r = subscribeSchema.safeParse({ email: "  Om.Fan@Example.COM ", list: "weekly", source: "home-hero" });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("om.fan@example.com");
  });
  it("rejects a bad email with a friendly message", () => {
    const r = subscribeSchema.safeParse({ email: "nope", list: "weekly", source: "home-hero" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toMatch(/valid email/);
  });
  it("rejects an unknown list", () => {
    expect(subscribeSchema.safeParse({ email: "a@b.co", list: "spam-list", source: "x" }).success).toBe(false);
  });
  it("rejects a filled bot-trap field", () => {
    expect(subscribeSchema.safeParse({ email: "a@b.co", list: "weekly", source: "x", fax: "123" }).success).toBe(false);
  });
  it("rejects an odd source tag", () => {
    expect(subscribeSchema.safeParse({ email: "a@b.co", list: "weekly", source: "<script>" }).success).toBe(false);
  });
});

describe("contact form", () => {
  const ok = { name: "Asha", email: "asha@example.com", topic: "brand", message: "Hello, let's work together." };
  it("accepts a normal message", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("needs a name", () => expect(contactSchema.safeParse({ ...ok, name: " " }).success).toBe(false));
  it("needs at least 10 characters of message", () => expect(contactSchema.safeParse({ ...ok, message: "hi" }).success).toBe(false));
  it("only allows the six design topics", () => {
    for (const t of ["brand", "ai-project", "speaking", "collab", "help", "other"]) expect(contactSchema.safeParse({ ...ok, topic: t }).success).toBe(true);
    expect(contactSchema.safeParse({ ...ok, topic: "labs" }).success).toBe(false);
  });
});
