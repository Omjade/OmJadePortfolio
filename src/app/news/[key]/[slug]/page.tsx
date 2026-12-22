import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { StoryView, storyHref } from "@/components/news/NewsViews";
import { allStories, desks, getStory, newsOpen, storiesInDesk } from "@/content/news";
import { breadcrumbs, graph, orgId, pageMeta, personId } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return newsOpen() ? allStories().map((s) => ({ key: s.desk, slug: s.slug })) : [];
}

export async function generateMetadata({ params }: { params: Promise<{ key: string; slug: string }> }) {
  const { key, slug } = await params;
  const s = getStory(key, slug);
  if (!s) return {};
  const meta = pageMeta({ title: s.seoTitle, description: s.description, path: storyHref(s), type: "article", image: s.image?.src });
  return { ...meta, ...((s.sample || s.status === "draft") && { robots: { index: false, follow: false } }) };
}

export default async function StoryPage({ params }: { params: Promise<{ key: string; slug: string }> }) {
  const { key, slug } = await params;
  const s = getStory(key, slug);
  if (!s || !newsOpen()) notFound();
  const url = absolute(storyHref(s));
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "NewsArticle",
            "@id": `${url}#article`,
            headline: s.headline,
            description: s.description,
            url,
            mainEntityOfPage: url,
            image: absolute(s.image?.src ?? "/og/default.png"),
            datePublished: s.published.toISOString(),
            dateModified: s.updatedAt.toISOString(),
            author: { "@id": personId, "@type": "Person", name: "Om Jade", url: absolute("/about") },
            publisher: { "@id": orgId },
            articleSection: desks[s.desk].name,
            citation: s.sources.map((x) => x.url),
          },
          breadcrumbs([{ name: "AI News", path: "/news" }, { name: desks[s.desk].name, path: `/news/${s.desk}` }, { name: s.headline, path: storyHref(s) }]),
        )}
      />
      <StoryView s={s} more={storiesInDesk(s.desk).filter((m) => m !== s).slice(0, 3)} />
    </>
  );
}
