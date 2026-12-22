import Page from "@/designs/store/Page";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { absolute, offers } from "@/lib/site";

export const metadata = pageMeta({
  title: "Om Jade Store: Claude Skills and AI Tools",
  description: "Digital products built and used by Om Jade, including the Claude Video Editing Skills Pack. Pay once, download instantly and get started in minutes.",
  path: "/store",
  image: "/og/store.png",
});

export default function Store() {
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", url: absolute("/store"), name: "Om Jade Store" },
          { "@type": "ItemList", itemListElement: offers.products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(`/store/${p.slug}`), name: p.name })) },
          breadcrumbs([{ name: "Store", path: "/store" }]),
        )}
      />
      <SiteHeader current="/store" />
      <main id="main"><Page view="home" /></main>
      <SiteFooter />
    </>
  );
}
