import Page from "@/designs/contact/Page";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, organization, pageMeta, person, website } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Om Jade: Brands, AI Projects and Speaking",
  description:
    "Contact Om Jade about brand partnerships, AI projects, speaking or community help. Every message is read personally and answered within two working days.",
  path: "/contact",
  image: "/og/contact.png",
});

export default function Route() {
  return (
    <>
      <JsonLd
        data={graph(
          person,
          organization,
          website,
          { "@type": "ContactPage", "@id": absolute("/contact#page"), url: absolute("/contact"), name: "Contact Om Jade", about: { "@id": person["@id"] }, isPartOf: { "@id": website["@id"] } },
          breadcrumbs([{ name: "Contact", path: "/contact" }]),
        )}
      />
      <SiteHeader current="/contact" />
      <main id="main">
        <Page />
      </main>
      <SiteFooter />
    </>
  );
}
