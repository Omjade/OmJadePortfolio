import Page from "@/designs/labs/Page";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { labsOrg } from "@/lib/labs-seo";

export const metadata = pageMeta({
  title: "AI Automation Agency and AI Agent Builders | Jade AI Labs",
  description: "Jade AI Labs is an AI automation agency that builds agents, automations and custom AI solutions around your use case, end to end. Start with a free AI audit.",
  path: "/labs",
  image: "/og/labs.png",
});

export default function Labs() {
  return (
    <>
      <JsonLd data={graph(labsOrg, breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }]))} />
      <Page />
    </>
  );
}
