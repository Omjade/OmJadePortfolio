// Blog categories and topic hubs (keyword map section 2). One hub owns one main keyword.
// `path` is the niche in the address: /blog/<path> lists the niche, /blog/<path>/<title> is a post.
export const categories = {
  "learn-ai": { path: "learn", name: "Learn AI", goal: "community" },
  "ai-for-business": { path: "business", name: "AI for Business", goal: "labs" },
  tools: { path: "tools", name: "Tools", goal: "email" },
  tutorials: { path: "tutorials", name: "Tutorials", goal: "community" },
  careers: { path: "careers", name: "Careers", goal: "email" },
  "build-in-public": { path: "build", name: "Build in Public", goal: "product" },
} as const;

export const hubs = {
  "ai-agents": { name: "AI agents", keyword: "AI agents tutorial", intro: "What AI agents are, how they work, when you need one and how to build your own, in reading order and written in plain English." },
  automation: { name: "Automation", keyword: "AI automation tutorial", intro: "Automate real work with AI, step by step: tutorials for n8n and other tools, with every setting explained and common problems fixed." },
  "ai-tools": { name: "AI tools", keyword: "best AI tools", intro: "AI tools for work and for creators compared fairly, including Claude, ChatGPT, Gemini and Perplexity, and what each one is good at." },
  "vibe-coding": { name: "Vibe coding", keyword: "vibe coding tutorial", intro: "Build apps, tools and creative workflows by describing them to AI, with Claude Code, clear steps and prompts you can copy and use." },
  "ai-for-business": { name: "AI for business", keyword: "AI for small business", intro: "Where AI pays off in a small business, which tasks to hand over first, what should stay with people and how to start without wasting money." },
  "ai-careers": { name: "AI careers", keyword: "how to become an AI engineer", intro: "Skills, roadmaps and practical advice for a career in AI: what to learn first, which projects to build and how to show your work." },
} as const;

export type CategoryKey = keyof typeof categories;
export type HubKey = keyof typeof hubs;
export type Goal = "email" | "labs" | "community" | "product";
export const categoryUrl = (k: CategoryKey) => `/blog/${categories[k].path}`;
export const categoryByPath = (path: string) => (Object.keys(categories) as CategoryKey[]).find((k) => categories[k].path === path);
