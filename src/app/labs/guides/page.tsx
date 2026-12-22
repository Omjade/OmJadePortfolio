import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView } from "@/components/labs/LabsViews";
import { guides } from "@/content/labs";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Cost Guides: Automation and Agents | Jade AI Labs", description: "Plain guides to what AI costs: what you pay for in AI automation and AI agents, what raises the price, what a quote should include and how to check payback.", path: "/labs/guides", image: "/og/labs.png" });

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Cost guides", path: "/labs/guides" }]))} />
      <LabsShell current="/labs/guides">
        <HubView name="Cost guides" title={["What AI ", "really costs."]} intro="No sales talk. These guides explain what you pay for, what makes it more expensive and how to check that it is worth it." items={guides.map((g) => ({ href: `/labs/guides/${g.slug}`, t: g.h1, d: g.answer.split(". ")[0] + "." }))} />
      </LabsShell>
    </>
  );
}
