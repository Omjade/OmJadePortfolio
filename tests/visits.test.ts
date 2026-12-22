import { describe, expect, it } from "vitest";
import { areaOf, channelOf, cleanHost, cleanPath, cleanTag, deviceOf, isBot } from "@/lib/visit";
import { nextSteps, type Facts } from "@/lib/insights";

describe("visit statistics", () => {
  it("names where a visit came from", () => {
    expect(channelOf("google.co.in")).toBe("Search");
    expect(channelOf("gemini.google.com")).toBe("AI answers");
    expect(channelOf("chatgpt.com")).toBe("AI answers");
    expect(channelOf("l.instagram.com")).toBe("Social");
    expect(channelOf("t.co")).toBe("Social");
    expect(channelOf("example.org")).toBe("Other sites");
    expect(channelOf("")).toBe("Direct");
    expect(channelOf("", "email")).toBe("Email");
  });
  it("puts a page under the right brand", () => {
    expect([areaOf("/"), areaOf("/portfolio"), areaOf("/blog/x"), areaOf("/labs/y"), areaOf("/store/z"), areaOf("/community")]).toEqual(["main", "main", "blog", "labs", "store", "community"]);
  });
  it("refuses anything that isn't a normal public page address", () => {
    for (const bad of ["/admin/people", "/api/x", "https://evil.example", "/a?b=<script>", "", null, "/" + "a".repeat(300)]) expect(cleanPath(bad)).toBeNull();
    expect(cleanPath("/blog/")).toBe("/blog");
    expect(cleanHost("<b>")).toBe("");
    expect(cleanTag("<script>x")).toBe("scriptx");
  });
  it("skips bots and reads the device", () => {
    expect(isBot("Googlebot/2.1")).toBe(true);
    expect(deviceOf("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)")).toBe("Phone");
    expect(deviceOf("Mozilla/5.0 (Windows NT 10.0)")).toBe("Computer");
  });
});

describe("what to do next", () => {
  const calm: Facts = { missing: [], unanswered: 0, oldestHours: 0, failed: 0, visits: 100, prevVisits: 90, signups: 5, days: 30, labsViews: 0, audits: 0, storeViews: 0, storeClicks: 0, communityViews: 0, communityClicks: 0, daysSincePost: 1 };
  it("stays quiet when all is well", () => expect(nextSteps(calm)).toEqual([]));
  it("puts late replies first", () => {
    const s = nextSteps({ ...calm, daysSincePost: 20, unanswered: 2, oldestHours: 50 });
    expect(s[0]).toMatchObject({ level: "now", title: "Answer 2 messages" });
    expect(s.at(-1)?.level).toBe("grow");
  });
});
