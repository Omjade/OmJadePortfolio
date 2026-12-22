import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import { parse as parseYaml } from "yaml";
import { Marked } from "marked";
import { live } from "@/lib/sections";

// News stories live in content/news/*.md. Every story needs two sources, a desk, a one-sentence
// summary and real times, or the build fails. Samples in content/news-samples/ load only when
// NEWS_SAMPLES=1 (local layout testing) and are never part of a live build.

export const desks = {
  ai: { name: "AI", intro: "Research, products and how people are really using AI.", tag: "AI" },
  launches: { name: "Models and launches", intro: "New models, features and tools, tested where we can.", tag: "Launch" },
  "big-tech": { name: "Big Tech tracker", intro: "The latest move from each company, one line each, linked to the full story.", tag: "Big Tech" },
  startups: { name: "Startups and funding", intro: "Who raised, who launched, who got acquired, and why it matters. Global, with an India view.", tag: "Startups" },
  tech: { name: "Tech", intro: "Phones, chips, apps and the tech you use every day.", tag: "Tech" },
  compare: { name: "Head to head", intro: "When something new launches, we put it next to what you already use: same task, same rules, a clear verdict.", tag: "Head to head" },
  policy: { name: "Policy and rules", intro: "AI laws, copyright cases and platform rules, explained in plain words with dates and sources.", tag: "Policy" },
} as const;
export type DeskKey = keyof typeof desks;
const deskKeys = Object.keys(desks) as [DeskKey, ...DeskKey[]];

const front = z.object({
  headline: z.string().min(20).max(95),
  seoTitle: z.string().min(10).max(60),
  description: z.string().min(120).max(160),
  desk: z.enum(deskKeys),
  summary: z.string().min(30).max(240), // who did what, and when
  whatHappened: z.string().min(20),
  whyItMatters: z.string().min(20),
  tryThis: z.string().optional(),
  brand: z.enum(["claude", "openai", "gemini", "google", "meta", "databricks", "replit", "sap", "robinhood", "eu", "youtube", "x", "facebook", "instagram"]).optional(), // official logo on the card
  model: z.object({ name: z.string(), maker: z.string(), date: z.coerce.date(), best: z.string().max(40), access: z.string().max(45) }).optional(), // fills the "Latest AI models" table
  company: z.string().optional(), // for the Big Tech tracker
  sources: z.array(z.object({ title: z.string(), url: z.string().url() })).min(2, "every story needs two sources"),
  related: z.string().optional(), // blog slug for the explainer link
  image: z.object({ src: z.string(), alt: z.string().min(5), credit: z.string().min(2) }).optional(),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  top: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
});

export type Story = z.infer<typeof front> & { slug: string; html: string; day: string; updatedAt: Date; sample: boolean };

const marked = new Marked({ gfm: true });
const showDrafts = () => process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

function loadDir(dir: string, sample: boolean): Story[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8").replace(/[\u200B-\u200D\u2060\uFEFF]/g, "");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) throw new Error(`${file}: missing front matter`);
    const parsed = front.safeParse(parseYaml(m[1]));
    if (!parsed.success) throw new Error(`news/${file}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    if (/[\u2013\u2014]/.test(raw)) throw new Error(`news/${file}: contains an em or en dash (house style)`);
    const d = parsed.data;
    return { ...d, slug: file.replace(/\.md$/, ""), html: m[2].trim() ? (marked.parse(m[2]) as string) : "", day: d.published.toISOString().slice(0, 10), updatedAt: d.updated ?? d.published, sample };
  });
}

export const allStories = cache((): Story[] => {
  const real = loadDir(path.join(process.cwd(), "content", "news"), false);
  const samples = process.env.NODE_ENV !== "production" && process.env.NEWS_SAMPLES === "1" ? loadDir(path.join(process.cwd(), "content", "news-samples"), true) : [];
  return [...real, ...samples].filter((s) => s.status === "published" || showDrafts()).sort((a, b) => b.published.getTime() - a.published.getTime());
});

export const getStory = (desk: string, slug: string) => allStories().find((s) => s.desk === desk && s.slug === slug);
export const storiesOnDay = (day: string) => allStories().filter((s) => s.day === day);
export const storiesInDesk = (desk: DeskKey) => allStories().filter((s) => s.desk === desk);
export const days = () => [...new Set(allStories().map((s) => s.day))];

// Newest AI models, from the stories that describe one.
export const latestModels = () => allStories().flatMap((s) => (s.model ? [{ ...s.model, story: s }] : [])).sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 8);

// ISO week key, e.g. 2026-W52
export function weekOf(d: Date): string {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t.getTime() - Date.UTC(y, 0, 1)) / 86400000 + 1) / 7);
  return `${y}-W${String(w).padStart(2, "0")}`;
}
export const weeks = () => [...new Set(allStories().map((s) => weekOf(s.published)))];
export const storiesInWeek = (week: string) => allStories().filter((s) => weekOf(s.published) === week);

// The day's brief: the top story first, then one per desk, five at most.
export function briefFor(day: string): Story[] {
  const list = storiesOnDay(day);
  const top = list.find((s) => s.top) ?? list[0];
  if (!top) return [];
  const rest = list.filter((s) => s !== top);
  const picked: Story[] = [top];
  for (const s of rest) if (picked.length < 5 && !picked.some((p) => p.desk === s.desk)) picked.push(s);
  for (const s of rest) if (picked.length < 5 && !picked.includes(s)) picked.push(s);
  return picked;
}

export const newsOpen = () => live.news || process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";
