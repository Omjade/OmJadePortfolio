import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import PostView from "@/components/blog/PostView";
import { allPosts, getPost, related } from "@/content/blog";
import { categories, categoryUrl } from "@/content/taxonomy";
import { breadcrumbs, graph, orgId, pageMeta, personId } from "@/lib/seo";
import { absolute } from "@/lib/site";
import { blogOpen } from "@/content/gate";
import "@/designs/post/post.css";
import "@/designs/post/responsive.css";

export const dynamicParams = false;



export function generateStaticParams() {
  return blogOpen() ? allPosts().map((p) => ({ category: categories[p.category].path, slug: p.slug })) : [];
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const post = getPost(slug);
  if (!post || categories[post.category].path !== category) return {};
  const meta = pageMeta({ title: post.seoTitle, description: post.description, path: post.url, type: "article", image: post.image, imageAlt: post.imageAlt });
  return {
    ...meta,
    ...(post.status === "draft" && { robots: { index: false, follow: false } }),
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.published.toISOString(), modifiedTime: post.updatedAt.toISOString(), authors: [absolute("/about")] },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const post = getPost(slug);
  if (!post || categories[post.category].path !== category || !blogOpen()) notFound();
  const url = absolute(post.url);
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.description,
            url,
            mainEntityOfPage: url,
            image: { "@type": "ImageObject", url: absolute(post.image), width: 1200, height: 630, caption: post.imageAlt },
            datePublished: post.published.toISOString(),
            dateModified: post.updatedAt.toISOString(),
            author: { "@id": personId, "@type": "Person", name: "Om Jade", url: absolute("/about") },
            publisher: { "@id": orgId },
            articleSection: categories[post.category].name,
            keywords: [post.primaryKeyword, ...post.secondaryKeywords, ...post.geoKeywords].join(", "),
            wordCount: post.words,
            inLanguage: "en",
          },
          { "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          breadcrumbs([{ name: "Blog", path: "/blog" }, { name: categories[post.category].name, path: categoryUrl(post.category) }, { name: post.title, path: post.url }]),
        )}
      />
      <SiteHeader current="/blog" />
      <main id="main" className="pg-post">
        <PostView post={post} relatedPosts={related(post)} />
      </main>
      <SiteFooter />
    </>
  );
}
