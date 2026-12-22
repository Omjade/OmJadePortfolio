import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView } from "@/components/labs/LabsViews";
import { industries } from "@/content/labs";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Solutions by Industry | Jade AI Labs", description: "AI agents and automation for 30 industries: clinics, trades, law, shops, schools, factories and more. See the first jobs to hand over and example returns.", path: "/labs/industries", image: "/og/labs.png" });

// One heading per sector, in the order they first appear.
const groups = [...new Set(industries.map((x) => x.group))].map((name) => ({ name, items: industries.filter((x) => x.group === name).map((s) => ({ href: `/labs/${s.slug}`, t: s.name, d: s.niches ? s.niches.slice(0, 4).map((n) => n.t).join(", ") : s.rightFor.replace(/^./, (c) => c.toUpperCase()) })) }));

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Industries", path: "/labs/industries" }]))} />
      <LabsShell current="/labs/industries">
        <HubView name="Industries" title={["AI built around ", "your industry."]} intro="Every industry has its own calls, forms and rules. These pages show the jobs worth handing over first, and what to be careful about." groups={groups} />
      </LabsShell>
    </>
  );
}
