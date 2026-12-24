import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import { parse as parseYaml } from "yaml";
import { Marked } from "marked";
import { categories, categoryUrl, hubs, type CategoryKey, type HubKey } from "./taxonomy";
import { partnerLinks } from "./partners";

// Blog posts live in content/blog/*.md (front matter + Markdown). Required fields are checked at
// build time, so a post without a title, description or image alt text fails the build, not the visitor.
// The same shape will be filled from Sanity once the editor is connected (plan phase 2).

const DIR = path.join(process.cwd(), "content", "blog");
const showDrafts = () => process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

const front = z.object({
  title: z.string().min(10).max(65), // the H1
  seoTitle: z.string().min(10).max(60),
  description: z.string().min(120).max(160),
  category: z.enum(Object.keys(categories) as [CategoryKey, ...CategoryKey[]]),
  hub: z.enum(Object.keys(hubs) as [HubKey, ...HubKey[]]),
  primaryKeyword: z.string().min(3),
  secondaryKeywords: z.array(z.string()).default([]),
  geoKeywords: z.array(z.string()).min(1), // the same search with a country or language, for tracking and structured data
  imageAlt: z.string().min(20).max(160), // describes the featured image, public/og/blog/<slug>.png (npm run og)
  dek: z.string().refine((s) => { const n = s.trim().split(/\s+/).length; return n >= 25 && n <= 70; }, "dek must answer in 25 to 70 words"),
  takeaways: z.array(z.string()).min(3).max(5),
  hero: z.object({ src: z.string(), alt: z.string().min(5), caption: z.string().optional() }).optional(),
  diagram: z.enum(["agent-loop"]).optional(), // built-in animated figure
  goal: z.enum(["email", "labs", "community", "product"]).optional(),
  emailList: z.enum(["course-7-days", "daily-brief", "weekly"]).default("course-7-days"),
  emailOffer: z.string().default("Get the free AI in 7 Days course"),
  emailOfferText: z.string().default("One short lesson a day for a week. Unsubscribe in one click."),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(2).max(8),
  summary: z.string().min(20),
  sources: z.array(z.object({ title: z.string(), url: z.string().url(), date: z.string().optional() })).default([]),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().default(false), // shown big at the top of /blog
  startHere: z.number().int().min(1).max(5).optional(), // position in the "Start here" path
});

export type Post = z.infer<typeof front> & {
  slug: string;
  url: string; // /blog/<niche>/<slug>
  sections: { id: string; title: string; html: string }[];
  readMinutes: number;
  words: number;
  updatedAt: Date;
  image: string;
  affiliate: boolean; // has at least one paid partner link, so the page shows the note
};

const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const marked = new Marked({ gfm: true });
// Each table sits in its own frame, so a wide one slides sideways on a phone and the page doesn't.
const toHtml = (md: string) => (marked.parse(md) as string).replace(/<table>/g, '<div class="tbl" tabindex="0" role="region" aria-label="Table"><table>').replace(/<\/table>/g, "</table></div>");

function load(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/[\u200B-\u200D\u2060\uFEFF]/g, ""); // strip invisible Unicode
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const parsed = front.safeParse(parseYaml(m[1]));
  if (!parsed.success) throw new Error(`${file}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  const body = m[2];
  if (/[\u2013\u2014]/.test(raw)) throw new Error(`${file}: contains an em or en dash (house style)`);
  // split the body into H2 sections; each becomes an anchor in "On this page"
  const parts = body.split(/^## +(.+)$/m);
  const sections: Post["sections"] = [];
  if (parts[0].trim()) sections.push({ id: "intro", title: "", html: toHtml(parts[0]) });
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i].trim();
    sections.push({ id: slugify(title), title, html: toHtml(parts[i + 1] || "") });
  }
  let affiliate = false;
  for (const s of sections) {
    const r = partnerLinks(s.html);
    s.html = r.html;
    affiliate ||= r.paid;
  }
  const words = body.split(/\s+/).filter(Boolean).length + parsed.data.dek.split(/\s+/).length;
  const slug = file.replace(/\.md$/, "");
  return { ...parsed.data, slug, url: `${categoryUrl(parsed.data.category)}/${slug}`, sections, words, readMinutes: Math.max(1, Math.round(words / 230)), updatedAt: parsed.data.updated ?? parsed.data.published, image: parsed.data.hero?.src ?? `/og/blog/${slug}.png`, affiliate };
}

export const allPosts = cache((): Post[] => {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .filter((p) => p.status === "published" || showDrafts())
    .sort((a, b) => b.published.getTime() - a.published.getTime());
});

export const getPost = (slug: string) => allPosts().find((p) => p.slug === slug);

// 3 related posts: same hub first, then same category, then newest.
export function related(post: Post, n = 3): Post[] {
  const others = allPosts().filter((p) => p.slug !== post.slug);
  const score = (p: Post) => (p.hub === post.hub ? 2 : 0) + (p.category === post.category ? 1 : 0);
  return others.sort((a, b) => score(b) - score(a) || b.published.getTime() - a.published.getTime()).slice(0, n);
}

export const postsInHub = (hub: HubKey) => allPosts().filter((p) => p.hub === hub).sort((a, b) => a.published.getTime() - b.published.getTime());
export const postsInCategory = (c: CategoryKey) => allPosts().filter((p) => p.category === c);
