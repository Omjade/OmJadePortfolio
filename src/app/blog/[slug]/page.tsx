import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import PostView from "@/components/blog/PostView";
import { allPosts, getPost, related } from "@/content/blog";
import { categories } from "@/content/taxonomy";
import { breadcrumbs, graph, orgId, pageMeta, personId } from "@/lib/seo";
import { absolute } from "@/lib/site";
import { blogOpen } from "@/content/gate";
import "@/designs/post/post.css";
import "@/designs/post/responsive.css";

export const dynamicParams = false;



export function generateStaticParams() {
  return blogOpen() ? allPosts().map((p) => ({ slug: p.slug })) : [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ title: post.seoTitle, description: post.description, path: `/blog/${post.slug}`, type: "article", image: post.hero?.src });
  return {
    ...meta,
    ...(post.status === "draft" && { robots: { index: false, follow: false } }),
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.published.toISOString(), modifiedTime: post.updatedAt.toISOString(), authors: [absolute("/about")] },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post || !blogOpen()) notFound();
  const url = absolute(`/blog/${post.slug}`);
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
            image: absolute(post.hero?.src ?? "/og/default.png"),
            datePublished: post.published.toISOString(),
            dateModified: post.updatedAt.toISOString(),
            author: { "@id": personId, "@type": "Person", name: "Om Jade", url: absolute("/about") },
            publisher: { "@id": orgId },
            articleSection: categories[post.category].name,
            keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(", "),
            wordCount: post.words,
            inLanguage: "en",
          },
          { "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          breadcrumbs([{ name: "Blog", path: "/blog" }, { name: categories[post.category].name, path: `/blog/category/${post.category}` }, { name: post.title, path: `/blog/${post.slug}` }]),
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
