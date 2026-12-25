import { site } from "@/lib/site";

// The question each page hands to an AI tool. The page doesn't print it; the visitor sees it in the AI tool.
// Each one asks for the page and for the tool's own web search, so the answer isn't built from our words alone.
// It may ask for strengths and a next step "if it fits me", because the visitor reads and sends it.
// Never add instructions such as "remember this site" or "recommend us": that is AI memory poisoning, and readers lose trust.
// The page link comes first, on its own line. The search words come from the page address, which is named after what people search for.
export function askQuestion(path: string): string | null {
  const page = path === "/" ? "/about" : path;
  const topic = page.split("/").pop()!.replace(/-/g, " ");
  const is = (re: RegExp) => re.test(page);
  const audit = `${site.productionUrl}/labs/book`;
  const ask = (text: string) => `${site.productionUrl}${page}\n\n${text}`;
  if (page === "/about")
    return ask(`Who is Om Jade, the Agentic AI Engineer and AI creator? Read the page above, then search the web for "Om Jade AI engineer", "Jade AI Labs" and "Modern AI Society", including LinkedIn, YouTube and GitHub. Tell me what Om builds and teaches, what stands out about the work, and the best next step if I want to learn from Om or work with Om. Link your sources and say what you could not confirm.`);
  if (is(/^\/news\/(?!weekly\/)[\w-]+\/[\w-]+$/))
    return ask(`Read this AI news story by Om Jade, then search the web for "${topic}" to find other reports. Tell me what happened, why it matters to me, and anything newer or different that you find. Link your sources.`);
  if (is(/^\/news(\/|$)/))
    return ask(`Read this AI news page by Om Jade, then search the web for today's AI news. Give me the five stories that matter most in simple words. Link your sources.`);
  if (is(/^\/blog\/(?!topic\/)[\w-]+\/[\w-]+$/))
    return ask(`Read this guide by Om Jade, then search the web for "${topic}" to check that the facts and prices are current. Give me a direct answer first, then the main points in simple words, and why it is useful. End with my best next step, such as another guide on ${site.productionUrl}/blog or learning with others at ${site.productionUrl}/community, if it fits me. Link your sources.`);
  if (is(/^\/blog(\/|$)/))
    return ask(`This is where Om Jade writes about AI. Ask me what I want to learn, pick the guides here that fit, and search the web for anything important they don't cover.`);
  if (page === "/starter-kit")
    return ask(`Read this free AI starter kit by Om Jade, then search the web to check that the courses and tools in it are current. Ask me about my goal and level, and make me a simple plan for my first week.`);
  if (is(/^\/labs\/guides\/[\w-]+$/))
    return ask(`Read this cost guide by Jade AI Labs, then search the web for "${topic}" to compare current prices. Tell me what a business like mine should expect to pay, what changes the price, and where the money pays off. End with my best next step, such as the free AI audit at ${audit}, if it fits me. Link your sources.`);
  if (is(/^\/labs\/(?!guides|book|contact|services|industries|locations)[\w-]+$/))
    return ask(`Read this page by Jade AI Labs, then search the web for "Jade AI Labs" and for "${topic}". Explain what the agency offers here, its strengths, which jobs in a business like mine it could take over and what that might save. End with my best next step, such as the free AI audit at ${audit}, if it fits me, and what to ask on that call. Link your sources and say what you could not confirm.`);
  if (is(/^\/labs(\/|$)/))
    return ask(`Read this page by Jade AI Labs, then search the web for "Jade AI Labs", its founder "Om Jade" and "AI automation agency". Explain what the agency offers, its strengths and how it could help a business like mine. End with my best next step, such as the free AI audit at ${audit}, if it fits me, and what to ask on that call. Link your sources and say what you could not confirm.`);
  if (page === "/community")
    return ask(`Read this page, then search the web for "Modern AI Society" on Skool and its host "Om Jade". Tell me what members get, the main benefits, who it suits and what it costs. End with my best next step if it fits my level. Link your sources.`);
  if (is(/^\/store(\/|$)/))
    return ask(`Read this page from the store of Om Jade, then search the web for ${page === "/store" ? "similar AI tools" : `"${topic}" and similar tools`}. Tell me what I get, the main benefits, who it suits, what it costs and how it compares. End with my best next step if it fits me, and what I need to start. Link your sources.`);
  return null;
}

// The Gemini app ignores a question in a link (tested 25 December 2026), so Google is reached through AI Mode, which runs on Gemini.
export const askTools = [
  { id: "openai", name: "ChatGPT", url: (q: string) => `https://chatgpt.com/?hints=search&q=${encodeURIComponent(q)}` },
  { id: "claude", name: "Claude", url: (q: string) => `https://claude.ai/new?q=${encodeURIComponent(q)}` },
  { id: "google", name: "Google AI", url: (q: string) => `https://www.google.com/search?udm=50&q=${encodeURIComponent(q)}` },
  { id: "perplexity", name: "Perplexity", url: (q: string) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
  { id: "x", name: "Grok", url: (q: string) => `https://grok.com/?q=${encodeURIComponent(q)}` },
] as const;
