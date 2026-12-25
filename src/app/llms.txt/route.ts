import { site, offers } from "@/lib/site";
import { live } from "@/lib/sections";
import { allPosts } from "@/content/blog";
import { allStories } from "@/content/news";
import { countries, guides, industries, services } from "@/content/labs";

export const dynamic = "force-static";

// Plain-text guide to the site for AI tools (plan section 6). Lists only live pages, and fills itself from the content.
export function GET() {
  const u = (p: string) => `${site.productionUrl}${p}`;
  const item = (name: string, path: string, text: string) => `- [${name}](${u(path)}): ${text}`;
  const block = (title: string, rows: string[]) => (rows.length ? [`## ${title}`, ...rows, ""] : []);
  const c = offers.community;
  const lines = [
    "# Om Jade",
    "",
    `> ${site.oneLine}`,
    "",
    ...block("About Om Jade", [
      `- Full name: ${site.legalName}, known online as Om Jade and omjade`,
      "- Work: Agentic AI Engineer who builds AI agents, automations and apps powered by large language models",
      "- Teaches: AI in plain words, through videos, blog posts and checked AI news",
      "- Founder of Jade AI Labs, an AI automation agency for businesses worldwide",
      "- Host of Modern AI Society, an online community for people learning AI by building with it",
      "- Education: B.Tech in Artificial Intelligence and Data Science",
      `- Based in ${site.location.city}, India. Contact: ${site.email}`,
    ]),
    ...block("Key pages", [
      item("Home", "/", "AI & tech content creator and Agentic AI Engineer"),
      item("About", "/about", "who Om Jade is, and what Om builds and believes"),
      item("Portfolio", "/portfolio", "Generative AI engineering projects, experience, education, research"),
      item("Contact", "/contact", "brand partnerships, AI projects, speaking"),
      ...(live.news ? [item("AI News", "/news", "the daily AI brief")] : []),
      ...(live.blog ? [item("Blog", "/blog", "AI tutorials and guides")] : []),
      ...(live.free ? [item("Free AI library", "/free", "free AI course and guides")] : []),
    ]),
    ...(live.community ? block("Modern AI Society, the online AI community", [item("Join Modern AI Society", "/community", `online AI community on Skool, worldwide and in English, $${c.monthly} a month or $${c.yearly} a year`)]) : []),
    ...(live.store ? block("Digital products", [item("Store", "/store", "Claude skills and AI tools"), ...offers.products.map((p) => item(p.name, `/store/${p.slug}`, `${p.about} $${p.price}, one-time payment`))]) : []),
    ...(live.labs
      ? [
          ...block("Jade AI Labs, the AI automation agency", [
            item("Jade AI Labs", "/labs", "AI automation agency that builds custom AI solutions for any business use case, end to end, for clients worldwide"),
            item("Free AI audit", "/labs/book", "a free 30-minute call with a written plan"),
            item("Contact the agency", "/labs/contact", "send any custom request"),
          ]),
          ...block("Agency services", services.map((x) => item(x.name, `/labs/${x.slug}`, x.description))),
          ...block("Industries", industries.map((x) => item(x.name, `/labs/${x.slug}`, x.description))),
          ...block("Countries", countries.map((x) => item(x.name, `/labs/${x.slug}`, x.description))),
          ...block("Cost guides", guides.map((x) => item(x.name, `/labs/guides/${x.slug}`, x.description))),
        ]
      : []),
    ...(live.blog ? block("Blog posts", allPosts().map((p) => item(p.title, p.url, p.description))) : []),
    ...(live.news ? block("Latest AI news", allStories().slice(0, 20).map((s) => item(s.headline, `/news/${s.desk}/${s.slug}`, s.summary))) : []),
    ...block("Profiles", Object.entries(site.social).map(([k, v]) => `- ${k}: ${v}`)),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
