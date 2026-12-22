import { describe, expect, it } from "vitest";
import { countries, guides, industries, labsName, services } from "@/content/labs";

const pages = [...services, ...industries, ...countries, ...guides];
describe("Jade AI Labs pages", () => {
  it("have unique addresses, titles, descriptions and keywords", () => {
    for (const k of ["slug", "seoTitle", "description", "keyword"] as const) expect(new Set(pages.map((p) => p[k])).size).toBe(pages.length);
  });
  it("fit search result lengths", () => {
    for (const p of pages) {
      expect(p.seoTitle.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(120);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
  });
  it("link only to pages that exist, with no placeholders or dashes", () => {
    for (const s of services) for (const r of s.related) expect(labsName(r)).not.toBe(r);
    expect(JSON.stringify(pages)).not.toMatch(/\[X\]|[\u2013\u2014]/);
  });
});
