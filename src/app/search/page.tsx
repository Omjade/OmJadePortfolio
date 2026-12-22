import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PostCard from "@/components/blog/PostCard";
import { searchPosts } from "@/content/search";
import { blogOpen } from "@/content/gate";
import { pageMeta } from "@/lib/seo";
import "@/designs/blog/blog.css";
import "@/designs/blog/responsive.css";

export const metadata = pageMeta({ title: "Search | Om Jade", description: "Search every guide, tutorial and news story on omjade.com.", path: "/search", noindex: true });

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  if (!blogOpen()) notFound();
  const q = ((await searchParams).q ?? "").slice(0, 120);
  const results = q ? searchPosts(q) : [];
  return (
    <>
      <SiteHeader current="/blog" />
      <main id="main" className="pg-blog">
        <section className="bh wrap bh-list">
          <div className="bh-l">
            <span className="kick">Search</span>
            <h1>Find a guide.</h1>
            <form action="/search" method="get" role="search" className="search sm search-form">
              <label htmlFor="q" className="sr-only">Search the site</label>
              <input id="q" name="q" type="search" defaultValue={q} placeholder="what is an AI agent" autoComplete="off" />
              <button type="submit" className="s-k">Search</button>
            </form>
            {q && <p className="lead">{results.length ? `${results.length} result${results.length === 1 ? "" : "s"} for "${q}"` : `Nothing yet for "${q}". Try a shorter word, like "agent" or "automation".`}</p>}
          </div>
        </section>
        {results.length > 0 && (
          <section className="sec sec-list">
            <div className="wrap">
              <div className="pgrid">{results.map((p) => <PostCard key={p.slug} post={p} />)}</div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
