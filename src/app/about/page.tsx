import Page from "@/designs/about/Page";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, organization, pageMeta, person, website } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Om Jade: Agentic AI Engineer and AI Creator",
  description:
    "Who is Om Jade? An Agentic AI Engineer and AI creator who builds AI agents and automations, founded Jade AI Labs and hosts Modern AI Society.",
  path: "/about",
  image: "/og/about.png",
  type: "profile",
});

export default function Route() {
  return (
    <>
      <JsonLd
        data={graph(
          person,
          organization,
          website,
          { "@type": "ProfilePage", "@id": absolute("/about#page"), url: absolute("/about"), name: "About Om Jade", mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": website["@id"] } },
          breadcrumbs([{ name: "About", path: "/about" }]),
        )}
      />
      <SiteHeader current="/about" />
      <main id="main">
        <Page />
      </main>
      <SiteFooter />
    </>
  );
}
