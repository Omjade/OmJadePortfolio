import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { contactTopics, lists } from "@/lib/rules";

const read = (p: string) => fs.readFileSync(p, "utf8");
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.(ts|tsx)$/.test(e.name) ? [path.join(d, e.name)] : []));
const code = walk("src").map(read).join("\n");
const all = (text: string, re: RegExp) => [...new Set([...text.matchAll(re)].map((m) => m[1]))];

describe("frontend, backend and docs match", () => {
  const needed = all(read(".env.example"), /^([A-Z][A-Z0-9_]+)=/gm);
  const documented = [...needed, ...all(read("README.md"), /^\| `([A-Z][A-Z0-9_]+)`/gm)]; // optional keys are in the README
  it("documents every environment key the code reads", () => {
    const platform = ["NODE_ENV", "VERCEL", "VERCEL_ENV", "VERCEL_PROJECT_PRODUCTION_URL"];
    expect(all(code, /process\.env\.([A-Z0-9_]+)/g).filter((k) => !platform.includes(k) && !documented.includes(k))).toEqual([]);
  });
  it("keeps real values out of the public example file", () => {
    expect(read(".env.example").split(/\r?\n/).filter((l) => /^[A-Z0-9_]+=./.test(l)).map((l) => l.split("=")[0])).toEqual([]);
  });
  it("documents every key the live build requires", () => {
    expect(all(read("scripts/check-env.ts"), /"([A-Z][A-Z0-9_]{5,})"/g).filter((k) => !needed.includes(k))).toEqual([]);
  });
  it("only signs people up to lists the server knows", () => {
    for (const l of all(code, /<SubscribeForm[^>]*list="([^"]+)"/g)) expect(lists).toContain(l);
  });
  it("only links to contact topics the server accepts", () => {
    for (const t of all(code, /contact\?topic=([a-z-]+)/g)) expect(contactTopics).toContain(t);
    expect(all(read("src/designs/contact/Rise.tsx"), /name="topic" defaultValue="([^"]+)"/g).sort()).toEqual([...contactTopics].sort());
  });
  it("runs scheduled jobs at most once a day, or Vercel's free plan refuses the deployment", () => {
    for (const c of JSON.parse(read("vercel.json")).crons) expect(c.schedule, c.path).toMatch(/^\d+ \d+ /);
  });
  it("has a route for every scheduled job and form", () => {
    for (const c of JSON.parse(read("vercel.json")).crons) expect(fs.existsSync(`src/app${c.path}/route.ts`), c.path).toBe(true);
    for (const a of all(code, /action="(\/api\/[a-z/]+)"/g)) expect(fs.existsSync(`src/app${a}/route.ts`), a).toBe(true);
  });
});
