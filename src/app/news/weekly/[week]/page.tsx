import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { StoryList } from "@/components/news/NewsViews";
import { newsOpen, storiesInWeek, weeks } from "@/content/news";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return newsOpen() ? weeks().map((week) => ({ week })) : [];
}

const label = (w: string) => `Week ${Number(w.split("-W")[1])}, ${w.split("-W")[0]}`;

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  return pageMeta({ title: `AI News This Week: ${label(week)}`.slice(0, 60), description: `The weekly AI news roundup for ${label(week)}: every AI, tech and startup story of the week in plain words, each checked against two sources.`.slice(0, 158), path: `/news/weekly/${week}`, type: "article" });
}

export default async function Week({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  if (!newsOpen()) notFound();
  const stories = storiesInWeek(week);
  if (!stories.length) notFound();
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "AI News", path: "/news" }, { name: label(week), path: `/news/weekly/${week}` }]))} />
      <StoryList kicker="The weekly roundup" title={label(week)} intro="Every story of the week in one place, newest first, each checked against two sources." stories={stories} crumb={label(week)} />
    </>
  );
}
