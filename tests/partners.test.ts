import { describe, expect, it } from "vitest";
import { partnerLinks, partners } from "@/content/partners";

const list = { a: { name: "A", site: "https://a.com/", link: "" }, b: { name: "B", site: "https://b.com/", link: "https://b.com/?via=x&y=1" } };

describe("affiliate links", () => {
  it("sends readers to the normal site until there is a personal link", () => {
    expect(partnerLinks('<a href="partner:a">A</a>', list)).toEqual({ html: '<a href="https://a.com/" target="_blank" rel="noopener">A</a>', paid: false });
  });
  it("marks a paid link as sponsored and tells the page to show the note", () => {
    expect(partnerLinks('<a href="partner:b">B</a>', list)).toEqual({ html: '<a href="https://b.com/?via=x&amp;y=1" target="_blank" rel="sponsored noopener">B</a>', paid: true });
  });
  it("stops on a partner that doesn't exist", () => {
    expect(() => partnerLinks('<a href="partner:zzz">Z</a>', list)).toThrow("zzz");
  });
  it("uses secure addresses only", () => {
    for (const p of Object.values(partners)) for (const u of [p.site, p.link].filter(Boolean)) expect(u).toMatch(/^https:\/\//);
  });
});
