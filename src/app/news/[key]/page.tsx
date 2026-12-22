import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { StoryList } from "@/components/news/NewsViews";
import { briefFor, days, desks, newsOpen, storiesInDesk, storiesOnDay, type DeskKey } from "@/content/news";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";

// /news/<desk> lists a desk; /news/<YYYY-MM-DD> is that day's brief.
export const dynamicParams = false;
const isDay = (k: string) => /^\d{4}-\d{2}-\d{2}$/.test(k);
const dayName = (k: string) => new Date(`${k}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function generateStaticParams() {
  if (!newsOpen()) return [];
  return [...(Object.keys(desks) as DeskKey[]).filter((d) => storiesInDesk(d).length).map((key) => ({ key })), ...days().map((key) => ({ key }))];
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (isDay(key)) {
    const n = dayName(key);
    return pageMeta({ title: `AI News, ${n}`.slice(0, 60), description: `The daily AI brief for ${n}: the top AI, tech and startup stories in plain words, each checked against two sources, with why it matters.`.slice(0, 158), path: `/news/${key}`, type: "article" });
  }
  if (!(key in desks)) return {};
  const d = desks[key as DeskKey];
  return pageMeta({ title: `${d.name} News: Latest Updates | Om Jade`.slice(0, 60), description: `${d.intro} The latest ${d.name.toLowerCase()} stories from Om Jade's AI News desk, each checked against two sources.`.slice(0, 158), path: `/news/${key}` });
}

export default async function Key({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!newsOpen()) notFound();
  if (isDay(key)) {
    const brief = briefFor(key);
    const all = storiesOnDay(key);
    if (!all.length) notFound();
    const stories = [...brief, ...all.filter((s) => !brief.includes(s))];
    return (
      <>
        <JsonLd data={graph(breadcrumbs([{ name: "AI News", path: "/news" }, { name: dayName(key), path: `/news/${key}` }]))} />
        <StoryList kicker="The daily brief" title={dayName(key)} intro="The day's AI, tech and startup news in plain words, each story checked against two sources." stories={stories} crumb={key} />
      </>
    );
  }
  if (!(key in desks)) notFound();
  const desk = key as DeskKey;
  const stories = storiesInDesk(desk);
  if (!stories.length) notFound();
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "AI News", path: "/news" }, { name: desks[desk].name, path: `/news/${desk}` }]))} />
      <StoryList kicker="Desk" title={desks[desk].name} intro={desks[desk].intro} stories={stories} crumb={desks[desk].name} />
    </>
  );
}
