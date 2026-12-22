import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import PostList from "@/components/blog/PostList";
import { postsInHub } from "@/content/blog";
import { blogOpen } from "@/content/gate";
import { hubs, type HubKey } from "@/content/taxonomy";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { absolute } from "@/lib/site";
import "@/designs/blog/blog.css";
import "@/designs/blog/responsive.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return blogOpen() ? (Object.keys(hubs) as HubKey[]).filter((k) => postsInHub(k).length).map((k) => ({ topic: k })) : [];
}

const info = (k: HubKey) => {
  const x = hubs[k] as { name: string; intro?: string };
  return { name: x.name, intro: x.intro ?? `Every ${x.name} post on the Om Jade blog, newest first: clear guides and tutorials written in plain words by an AI engineer.` };
};

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const k = (await params).topic as HubKey;
  if (!(k in hubs)) return {};
  const { name, intro } = info(k);
  const title = `${name}: Guides and Tutorials | Om Jade Blog`.slice(0, 60);
  const description = (intro.length >= 120 ? intro : `${intro} Clear, tested guides by AI engineer Om Jade.`).slice(0, 158);
  return pageMeta({ title, description, path: `/blog/topic/${k}` });
}

export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const k = (await params).topic as HubKey;
  if (!blogOpen() || !(k in hubs)) notFound();
  const posts = postsInHub(k);
  if (!posts.length) notFound();
  const { name, intro } = info(k);
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", url: absolute(`/blog/topic/${k}`), name },
          { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(`/blog/${p.slug}`), name: p.title })) },
          breadcrumbs([{ name: "Blog", path: "/blog" }, { name, path: `/blog/topic/${k}` }]),
        )}
      />
      <SiteHeader current="/blog" />
      <main id="main" className="pg-blog">
        <PostList kicker="Topic hub" title={name} intro={intro} posts={posts} crumb={{ name, href: `/blog/topic/${k}` }} />
      </main>
      <SiteFooter />
    </>
  );
}
