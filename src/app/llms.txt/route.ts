import { site } from "@/lib/site";
import { live } from "@/lib/sections";

export const dynamic = "force-static";

// Plain-text guide to the site for AI tools (plan section 6). Lists only live pages.
export function GET() {
  const u = (p: string) => `${site.productionUrl}${p}`;
  const lines = [
    "# Om Jade",
    "",
    `> ${site.oneLine}`,
    "",
    "## Key pages",
    `- [Home](${u("/")}): AI & tech content creator and Agentic AI Engineer`,
    `- [About](${u("/about")}): who Om Jade is, what he builds and believes`,
    `- [Portfolio](${u("/portfolio")}): Generative AI engineering projects, experience, education, research`,
    `- [Contact](${u("/contact")}): brand partnerships, AI projects, speaking`,
    ...(live.news ? [`- [AI News](${u("/news")}): the daily AI brief`] : []),
    ...(live.blog ? [`- [Blog](${u("/blog")}): AI tutorials and guides`] : []),
    ...(live.free ? [`- [Free AI library](${u("/free")}): free AI course and guides`] : []),
    ...(live.community ? [`- [Modern AI Society](${u("/community")}): AI community on Skool`] : []),
    ...(live.store ? [`- [Store](${u("/store")}): Claude skills and AI tools`] : []),
    ...(live.labs ? [`- [Jade AI Labs](${u("/labs")}): AI automation agency that builds custom AI solutions for any business use case, end to end`] : []),
    "",
    "## Profiles",
    ...Object.entries(site.social).map(([k, v]) => `- ${k}: ${v}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
