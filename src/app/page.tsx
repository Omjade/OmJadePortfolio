import Page from "@/designs/home/Page";
import { faq } from "@/designs/home/Div";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { faqLd, graph, organization, pageMeta, person, website } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const metadata = pageMeta({
  title: "Om Jade: AI & Tech Content Creator and AI Engineer",
  description:
    "Om Jade is an AI & tech content creator and Agentic AI Engineer from India. He builds AI agents and explains AI in plain words. Free guides, tutorials and more.",
  path: "/",
  image: "/og/home.png",
});

export default function Route() {
  return (
    <>
      <JsonLd
        data={graph(person, organization, website, {
          "@type": "WebPage",
          "@id": absolute("/#page"),
          url: absolute("/"),
          name: "Om Jade: AI & Tech Content Creator and AI Engineer",
          about: { "@id": person["@id"] },
          isPartOf: { "@id": website["@id"] },
        }, faqLd(faq))}
      />
      <SiteHeader current="/" cta={{ label: "Get the weekly email", href: "#newsletter" }} />
      <main id="main">
        <Page />
      </main>
      <SiteFooter />
    </>
  );
}
