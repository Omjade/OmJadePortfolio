import "server-only";
import { allPosts, type Post } from "./blog";

// Simple ranked search over posts: title and keywords count most, then description and text.
export function searchPosts(q: string, limit = 30): Post[] {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1).slice(0, 8);
  if (!terms.length) return [];
  const scored = allPosts().map((p) => {
    const title = p.title.toLowerCase();
    const kw = [p.primaryKeyword, ...p.secondaryKeywords].join(" ").toLowerCase();
    const desc = `${p.description} ${p.dek}`.toLowerCase();
    const body = p.sections.map((s) => `${s.title} ${s.html.replace(/<[^>]+>/g, " ")}`).join(" ").toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 6;
      if (kw.includes(t)) score += 4;
      if (desc.includes(t)) score += 2;
      if (body.includes(t)) score += 1;
    }
    return { p, score };
  });
  return scored.filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.p);
}
