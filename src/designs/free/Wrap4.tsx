import PostCard from "@/components/blog/PostCard";
import type { Post } from "@/content/blog";

// Tutorials: real tutorial posts from the blog (the design's sample titles are not shown).
export default function Wrap4({ posts }: { posts: Post[] }) {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">Tutorials</span>
        <h2>Step by step, <span className="hl">with the result first.</span></h2>
        <p>See what you are building before you start. Every tutorial lists what you need, the exact steps and the common errors.</p>
      </div>
      <div className="pg-post"><div className="pgrid">{posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} />)}</div></div>
    </div>
  );
}
