import Link from "next/link";
import PostCard from "./PostCard";
import type { Post } from "@/content/blog";

// Hub and category pages (built from design 23): heading, intro, posts in order.
export default function PostList({ kicker, title, intro, posts, crumb }: { kicker: string; title: string; intro: string; posts: Post[]; crumb: { name: string; href: string } }) {
  return (
    <>
      <section className="bh wrap bh-list">
        <div className="bh-l">
          <nav className="mono crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span>{crumb.name}</span>
          </nav>
          <span className="kick">{kicker}</span>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
      </section>
      <section className="sec sec-list">
        <div className="wrap">
          {posts.length ? (
            <div className="pgrid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          ) : (
            <p className="lead">New posts are on the way.</p>
          )}
        </div>
      </section>
    </>
  );
}
