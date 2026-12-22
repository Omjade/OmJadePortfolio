import { allPosts } from "@/content/blog";
import { live } from "@/lib/sections";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// RSS feed of published posts.
export function GET() {
  const posts = live.blog ? allPosts().filter((p) => p.status === "published").slice(0, 50) : [];
  const base = site.productionUrl;
  const items = posts
    .map((p) => `<item><title>${esc(p.title)}</title><link>${base}/blog/${p.slug}</link><guid>${base}/blog/${p.slug}</guid><pubDate>${p.published.toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Om Jade Blog</title><link>${base}/blog</link><description>AI, explained and built.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
