import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { NewsHub, storyHref } from "@/components/news/NewsViews";
import { allStories, newsOpen } from "@/content/news";
import { breadcrumbs, graph, pageMeta, website } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const metadata = pageMeta({
  title: "AI News Today: The Daily AI Brief by Om Jade",
  description: "Today's AI news in plain words: five checked stories on models, launches, Big Tech and startups, with two sources each and one useful thing to try.",
  path: "/news",
});

export default function News() {
  if (!newsOpen()) notFound();
  const stories = allStories().slice(0, 20);
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", "@id": absolute("/news#page"), url: absolute("/news"), name: "AI News by Om Jade", isPartOf: { "@id": website["@id"] } },
          { "@type": "ItemList", itemListElement: stories.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(storyHref(s)), name: s.headline })) },
          breadcrumbs([{ name: "AI News", path: "/news" }]),
        )}
      />
      <NewsHub />
    </>
  );
}
