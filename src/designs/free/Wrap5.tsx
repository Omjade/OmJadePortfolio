import PostCard from "@/components/blog/PostCard";
import type { Post } from "@/content/blog";

// AI tools: real, dated tool reviews from the blog. Shown only once reviews exist.
export default function Wrap5({ posts }: { posts: Post[] }) {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">AI tools</span>
        <h2>Tested tools, <span className="lm">honest verdicts.</span></h2>
        <p>Every review shows the task we tested, the price today and who it suits. Each page shows its last-tested date.</p>
      </div>
      <div className="pg-post"><div className="pgrid">{posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} />)}</div></div>
    </div>
  );
}
