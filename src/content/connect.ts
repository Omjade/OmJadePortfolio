import "server-only";
import { allPosts, type Post } from "./blog";
import { getIndustry, getService } from "./labs";
import type { HubKey } from "./taxonomy";

// Which agency pages belong to which blog topic. Used both ways: a post links to the pages, the pages link back to the posts.
const services: Record<HubKey, string[]> = {
  "ai-agents": ["ai-agents", "voice-agents", "ai-automation"],
  automation: ["ai-automation", "ai-agents", "ai-consulting"],
  "ai-tools": ["ai-consulting", "custom-ai-solutions", "ai-automation"],
  "vibe-coding": ["ai-content", "ai-development", "ai-websites"],
  "ai-for-business": ["custom-ai-solutions", "ai-automation", "ai-consulting"],
  "ai-careers": ["ai-development", "ai-consulting", "ai-agents"],
};
// Extra links for single posts, by industry.
const industries: Record<string, string[]> = {
  "ai-for-small-business": ["home-services", "restaurants", "accounting-firms"],
  "what-is-an-ai-agent": ["dental-clinics", "real-estate"],
  "n8n-ai-email-assistant": ["law-firms", "recruitment"],
  "edit-reels-with-claude": ["coaches-and-creators", "marketing-agencies"],
  "chatgpt-vs-claude-vs-gemini-vs-perplexity": ["education", "startups-and-it"],
  "how-to-become-an-ai-engineer": ["saas", "startups-and-it"],
  "ai-chatbot-for-small-business": ["restaurants", "salons-and-spas", "ecommerce"],
  "ai-policy-template": ["law-firms", "accounting-firms", "healthcare"],
  "ai-roi": ["manufacturing", "logistics"],
  "ai-appointment-scheduling": ["dental-clinics", "salons-and-spas", "veterinary-clinics"],
  "ai-lead-generation": ["real-estate", "home-services", "marketing-agencies"],
  "n8n-vs-zapier": ["ecommerce", "startups-and-it"],
  "what-is-rag-in-ai": ["law-firms", "saas"],
  "ai-automation-specialist": ["marketing-agencies"],
};

export type PageLink = { href: string; label: string };

export function agencyLinks(post: Post): PageLink[] {
  const s = services[post.hub].map(getService).filter((x) => !!x).map((x) => ({ href: `/labs/${x.slug}`, label: x.name }));
  const i = (industries[post.slug] ?? []).map(getIndustry).filter((x) => !!x).map((x) => ({ href: `/labs/${x.slug}`, label: `AI for ${x.who.replace(/\.$/, "")}` }));
  return [...s, ...i];
}

// Posts for an agency page, best match first. Falls back to the posts for business readers.
export function postsFor(kind: "service" | "industry" | "country", id = "", n = 3): Post[] {
  const score = (p: Post) =>
    (kind === "industry" && industries[p.slug]?.includes(id) ? 4 : 0) +
    (kind === "service" && services[p.hub].includes(id) ? 4 - services[p.hub].indexOf(id) : 0) +
    (p.hub === "ai-for-business" ? 2 : p.hub === "ai-agents" || p.hub === "automation" ? 1 : 0);
  return allPosts().map((p) => ({ p, s: score(p) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map((x) => x.p);
}
