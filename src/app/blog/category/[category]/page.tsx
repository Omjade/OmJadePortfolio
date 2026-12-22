import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import PostList from "@/components/blog/PostList";
import { postsInCategory } from "@/content/blog";
import { blogOpen } from "@/content/gate";
import { categories, type CategoryKey } from "@/content/taxonomy";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { absolute } from "@/lib/site";
import "@/designs/blog/blog.css";
import "@/designs/blog/responsive.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return blogOpen() ? (Object.keys(categories) as CategoryKey[]).filter((k) => postsInCategory(k).length).map((k) => ({ category: k })) : [];
}

const info = (k: CategoryKey) => {
  const x = categories[k] as { name: string; intro?: string };
  return { name: x.name, intro: x.intro ?? `Every ${x.name} post on the Om Jade blog, newest first: clear guides and tutorials written in plain words by an AI engineer.` };
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const k = (await params).category as CategoryKey;
  if (!(k in categories)) return {};
  const { name, intro } = info(k);
  const title = `${name}: Guides and Tutorials | Om Jade Blog`.slice(0, 60);
  const description = (intro.length >= 120 ? intro : `${intro} Clear, tested guides by AI engineer Om Jade.`).slice(0, 158);
  return pageMeta({ title, description, path: `/blog/category/${k}` });
}

export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  const k = (await params).category as CategoryKey;
  if (!blogOpen() || !(k in categories)) notFound();
  const posts = postsInCategory(k);
  if (!posts.length) notFound();
  const { name, intro } = info(k);
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", url: absolute(`/blog/category/${k}`), name },
          { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(`/blog/${p.slug}`), name: p.title })) },
          breadcrumbs([{ name: "Blog", path: "/blog" }, { name, path: `/blog/category/${k}` }]),
        )}
      />
      <SiteHeader current="/blog" />
      <main id="main" className="pg-blog">
        <PostList kicker="Category" title={name} intro={intro} posts={posts} crumb={{ name, href: `/blog/category/${k}` }} />
      </main>
      <SiteFooter />
    </>
  );
}
