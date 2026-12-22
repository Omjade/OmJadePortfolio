import { describe, expect, it } from "vitest";
import { liveNav, live } from "@/lib/sections";
import { migrations } from "../src/server/db/migrations";

describe("navigation shows only live sections", () => {
  it("never lists a section that is switched off", () => {
    const hrefs = liveNav().map((n) => n.href);
    for (const [k, on] of Object.entries(live)) {
      const href = { news: "/news", blog: "/blog", free: "/free", community: "/community", store: "/store", labs: "/labs" }[k];
      expect(hrefs.includes(href!)).toBe(on);
    }
    expect(hrefs).toContain("/about");
    expect(hrefs).toContain("/contact");
  });
});

describe("database migrations", () => {
  it("have unique ids in order and no destructive statements", () => {
    const ids = migrations.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(ids);
    for (const m of migrations) for (const s of m.statements) expect(s).not.toMatch(/\b(DROP|TRUNCATE)\b/i);
  });
});
