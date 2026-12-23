import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { live } from "@/lib/sections";
import { allPosts, postsInCategory, postsInHub } from "@/content/blog";
import { allStories, desks, storiesInDesk, type DeskKey } from "@/content/news";
import { countries, guides, industries, services } from "@/content/labs";
import { offers } from "@/lib/site";
import { categories, categoryUrl, hubs, type CategoryKey, type HubKey } from "@/content/taxonomy";

// Real update dates per page. Change the date when the page's content changes.
const pages: { path: string; updated: string; priority: number; show?: boolean }[] = [
  { path: "/", updated: "2026-12-22", priority: 1 },
  { path: "/about", updated: "2026-12-22", priority: 0.8 },
  { path: "/portfolio", updated: "2026-12-22", priority: 0.8 },
  { path: "/contact", updated: "2026-12-22", priority: 0.6 },
  { path: "/news", updated: "2026-12-23", priority: 0.9, show: live.news },
  { path: "/blog", updated: "2026-12-22", priority: 0.9, show: live.blog },
  { path: "/free", updated: "2026-12-22", priority: 0.9, show: live.free },
  { path: "/community", updated: "2026-12-22", priority: 0.9, show: live.community },
  { path: "/store", updated: "2026-12-22", priority: 0.8, show: live.store },
  { path: "/labs", updated: "2026-12-22", priority: 0.9, show: live.labs },
  { path: "/privacy", updated: "2026-12-22", priority: 0.2 },
  { path: "/terms", updated: "2026-12-22", priority: 0.2 },
  { path: "/refunds", updated: "2026-12-22", priority: 0.2 },
  { path: "/disclosure", updated: "2026-12-22", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.productionUrl;
  const out: MetadataRoute.Sitemap = pages
    .filter((p) => p.show !== false)
    .map((p) => ({ url: `${base}${p.path === "/" ? "" : p.path}`, lastModified: new Date(p.updated), priority: p.priority }));
  const day = new Date("2026-12-22");
  if (live.store) for (const p of offers.products) out.push({ url: `${base}/store/${p.slug}`, lastModified: day, priority: 0.8 });
  if (live.labs) {
    for (const h of ["services", "industries", "locations", "guides", "book", "contact"]) out.push({ url: `${base}/labs/${h}`, lastModified: day, priority: 0.6 });
    for (const x of [...services, ...industries, ...countries]) out.push({ url: `${base}/labs/${x.slug}`, lastModified: day, priority: 0.8 });
    for (const g of guides) out.push({ url: `${base}/labs/guides/${g.slug}`, lastModified: new Date(g.updated), priority: 0.7 });
  }
  if (live.news) {
    for (const s of allStories()) if (s.status === "published" && !s.sample) out.push({ url: `${base}/news/${s.desk}/${s.slug}`, lastModified: s.updatedAt, priority: 0.7 });
    for (const d of Object.keys(desks) as DeskKey[]) {
      const list = storiesInDesk(d).filter((s) => s.status === "published" && !s.sample);
      if (list.length) out.push({ url: `${base}/news/${d}`, lastModified: new Date(Math.max(...list.map((s) => s.updatedAt.getTime()))), priority: 0.5 });
    }
  }
  if (live.blog) {
    const published = allPosts().filter((p) => p.status === "published");
    const newest = (list: typeof published) => list.reduce((d, p) => (p.updatedAt > d ? p.updatedAt : d), new Date(0));
    for (const p of published) out.push({ url: `${base}${p.url}`, lastModified: p.updatedAt, priority: 0.7 });
    for (const h of Object.keys(hubs) as HubKey[]) {
      const list = postsInHub(h).filter((p) => p.status === "published");
      if (list.length) out.push({ url: `${base}/blog/topic/${h}`, lastModified: newest(list), priority: 0.6 });
    }
    for (const c of Object.keys(categories) as CategoryKey[]) {
      const list = postsInCategory(c).filter((p) => p.status === "published");
      if (list.length) out.push({ url: `${base}${categoryUrl(c)}`, lastModified: newest(list), priority: 0.5 });
    }
  }
  return out;
}
