import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView } from "@/components/labs/LabsViews";
import { services } from "@/content/labs";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Agency Services and Custom Builds | Jade AI Labs", description: "AI services from Jade AI Labs: custom AI solutions built end to end, plus agents, automation, consulting, websites and content. Bring any use case to us.", path: "/labs/services", image: "/og/labs.png" });

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Services", path: "/labs/services" }]))} />
      <LabsShell current="/labs/services">
        <HubView cols={4} name="Services" title={["AI services that ", "do the work."]} intro="We design, build and run AI systems around your use case, end to end. These are common starting points, not limits. If yours is not here, describe it and we will plan it with you." items={services.map((s) => ({ href: `/labs/${s.slug}`, t: s.name, d: s.intro.split(". ")[0] + "." }))} />
      </LabsShell>
    </>
  );
}
