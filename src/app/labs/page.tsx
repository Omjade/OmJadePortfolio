import Page from "@/designs/labs/Page";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { labsOrg } from "@/lib/labs-seo";

export const metadata = pageMeta({
  title: "AI Automation Agency and AI Agent Builders | Jade AI Labs",
  description: "Jade AI Labs is an AI automation agency that builds AI agents and automations to answer, book, file and follow up for you. Start with a free AI audit.",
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
