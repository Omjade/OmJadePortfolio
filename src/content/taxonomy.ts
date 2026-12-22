// Blog categories and topic hubs (keyword map section 2). One hub owns one main keyword.
export const categories = {
  "learn-ai": { name: "Learn AI", goal: "community" },
  "ai-for-business": { name: "AI for Business", goal: "labs" },
  tools: { name: "Tools", goal: "email" },
  tutorials: { name: "Tutorials", goal: "community" },
  careers: { name: "Careers", goal: "email" },
  "build-in-public": { name: "Build in Public", goal: "product" },
} as const;

export const hubs = {
  "ai-agents": { name: "AI agents", keyword: "AI agents tutorial", intro: "What AI agents are, how they work and how to build your own, in reading order." },
  automation: { name: "Automation", keyword: "AI automation tutorial", intro: "Automate real work with AI: n8n, Make and Zapier, step by step." },
  "ai-tools": { name: "AI tools", keyword: "best AI tools", intro: "Tested AI tools for work and for creators, including Claude and ChatGPT, with what each one is good at." },
  "vibe-coding": { name: "Vibe coding", keyword: "vibe coding tutorial", intro: "Build apps and tools by describing them to AI, with Claude Code and friends." },
  "ai-for-business": { name: "AI for business", keyword: "AI for small business", intro: "Where AI pays off in a business, what it costs and how to start." },
  "ai-careers": { name: "AI careers", keyword: "how to become an AI engineer", intro: "Skills, roadmaps and real advice for a career in AI." },
} as const;

export type CategoryKey = keyof typeof categories;
export type HubKey = keyof typeof hubs;
export type Goal = "email" | "labs" | "community" | "product";
