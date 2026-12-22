import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView } from "@/components/labs/LabsViews";
import { services } from "@/content/labs";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Agency Services: Agents to Automation | Jade AI Labs", description: "Six AI services from Jade AI Labs: AI agents, voice agents, workflow automation, consulting, custom AI development and AI content systems. Start with an audit.", path: "/labs/services", image: "/og/labs.png" });

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Services", path: "/labs/services" }]))} />
      <LabsShell current="/labs/services">
        <HubView name="Services" title={["AI services that ", "do the work."]} intro="We design, build and run AI systems for businesses. Pick the service that matches your problem, or start with a free audit and we will tell you which one fits." items={services.map((s) => ({ href: `/labs/${s.slug}`, t: s.name, d: s.intro.split(". ")[0] + "." }))} />
      </LabsShell>
    </>
  );
}
