import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView } from "@/components/labs/LabsViews";
import { industries } from "@/content/labs";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Solutions by Industry | Jade AI Labs", description: "AI agents and automation by industry: clinics, real estate, e-commerce and SaaS. See the jobs AI can take over, example returns and the tools it works with.", path: "/labs/industries", image: "/og/labs.png" });

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Industries", path: "/labs/industries" }]))} />
      <LabsShell current="/labs/industries">
        <HubView name="Industries" title={["AI built around ", "your industry."]} intro="Every industry has its own calls, forms and rules. These pages show the jobs worth handing over first, and what to be careful about." items={industries.map((s) => ({ href: `/labs/${s.slug}`, t: s.name, d: s.intro.split(". ")[0] + "." }))} />
      </LabsShell>
    </>
  );
}
