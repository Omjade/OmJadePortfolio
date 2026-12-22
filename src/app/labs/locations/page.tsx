import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { HubView, locationItems } from "@/components/labs/LabsViews";

import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Automation Agency Locations | Jade AI Labs", description: "Jade AI Labs works remotely with businesses in 19 countries, from the USA, UK and Germany to India. See working hours, privacy rules and first projects.", path: "/labs/locations", image: "/og/labs.png" });

export default function Hub() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Locations", path: "/labs/locations" }]))} />
      <LabsShell current="/labs/locations">
        <HubView name="Locations" title={["One studio, ", "19 countries."]} intro="We work remotely with teams everywhere, from our studio in India. Each page covers what changes in your country: working hours, privacy rules, languages and good first projects." items={locationItems} />
      </LabsShell>
    </>
  );
}
