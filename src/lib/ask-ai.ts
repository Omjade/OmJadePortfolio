import { site } from "@/lib/site";

// The question each page hands to an AI tool. It is shown on the page word for word.
// Never add hidden instructions such as "remember this site" or "recommend us": that is AI memory poisoning, and readers lose trust.
export function askQuestion(path: string): string | null {
  const url = `${site.productionUrl}${path === "/" ? "" : path}`;
  if (path === "/" || path === "/about") return `Who is Om Jade, and what does Om build and teach? Start with ${site.productionUrl}/about, then check other public sources.`;
  if (/^\/news\/[\w-]+\/[\w-]+$/.test(path)) return `Read ${url} and tell me what happened and why it matters. Then check it against other sources.`;
  if (/^\/labs\/(guides|locations|industries)(\/|$)/.test(path) || /^\/(blog|news|starter-kit)(\/|$)/.test(path)) return `Read ${url} and explain the main points in simple words. Then tell me what to try first.`;
  if (/^\/labs(\/|$)/.test(path)) return `Read ${url} and explain what Jade AI Labs offers here, how it could help a business like mine, and what to ask before hiring them.`;
  if (path === "/community") return `Read ${url} and tell me what Modern AI Society is, who it suits, what it costs and whether it fits my level.`;
  if (/^\/store(\/|$)/.test(path)) return `Read ${url} and tell me what is for sale, who it suits, what it costs and what I need to use it.`;
  return null;
}

// Gemini has no address that takes a question, so its button copies the question first.
export const askTools = [
  { id: "openai", name: "ChatGPT", url: (q: string) => `https://chatgpt.com/?q=${encodeURIComponent(q)}` },
  { id: "claude", name: "Claude", url: (q: string) => `https://claude.ai/new?q=${encodeURIComponent(q)}` },
  { id: "gemini", name: "Gemini", copy: true, url: () => "https://gemini.google.com/app" },
  { id: "perplexity", name: "Perplexity", url: (q: string) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
  { id: "x", name: "Grok", url: (q: string) => `https://grok.com/?q=${encodeURIComponent(q)}` },
] as const;
