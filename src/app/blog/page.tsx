import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import BlogHome from "@/components/blog/BlogHome";
import { allPosts } from "@/content/blog";
import { blogOpen } from "@/content/gate";
import { breadcrumbs, graph, pageMeta, website } from "@/lib/seo";
import { absolute } from "@/lib/site";
import "@/designs/blog/blog.css";
import "@/designs/blog/responsive.css";
import "@/designs/post/post.css";

export const metadata = pageMeta({
  title: "AI Blog: Tutorials, Tools and Plain-English Guides",
  description: "Learn AI with clear guides, tested tools and step by step tutorials on AI agents, automation and AI for business, written by engineer Om Jade.",
  path: "/blog",
});

export default function Blog() {
  if (!blogOpen()) notFound();
  const posts = allPosts();
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", "@id": absolute("/blog#page"), url: absolute("/blog"), name: "Om Jade Blog", isPartOf: { "@id": website["@id"] } },
          { "@type": "ItemList", itemListElement: posts.slice(0, 20).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(`/blog/${p.slug}`), name: p.title })) },
          breadcrumbs([{ name: "Blog", path: "/blog" }]),
        )}
      />
      <SiteHeader current="/blog" />
      <main id="main" className="pg-blog">
        <BlogHome />
      </main>
      <SiteFooter />
    </>
  );
}
