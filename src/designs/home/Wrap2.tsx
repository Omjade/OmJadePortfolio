import Link from "next/link";
import Thumb from "@/components/blog/Thumb";
import { thumbOf } from "@/components/blog/PostCard";
import { allPosts, type Post } from "@/content/blog";
import { categories } from "@/content/taxonomy";
import { allStories, desks } from "@/content/news";
import { live } from "@/lib/sections";
import { featuredProduct } from "@/lib/site";

const Kick = ({ children }: { children: React.ReactNode }) => <span className="kick" style={{ color: "#55575C" }}>{children}</span>;
const meta = { fontSize: "13px", color: "#55575C" };

function Story({ post, thumb, dek, first }: { post: Post; thumb?: boolean; dek?: boolean; first?: boolean }) {
  return (
    <Link href={post.url} className="story" style={first ? { borderTop: "0", paddingTop: "0" } : undefined}>
      {thumb && <Thumb kind={thumbOf[post.category]} slug={post.slug} />}
      <Kick>{categories[post.category].name}</Kick>
      <span className="np-h" style={{ fontSize: thumb || dek ? "22px" : "19px" }}>{post.title}</span>
      {dek && <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#3A3B3F" }}>{post.description}</span>}
      <span style={meta}>{post.readMinutes} min read</span>
    </Link>
  );
}

// "The Latest" front page (design 02), filled from the published posts, the newest story and the store.
export default function Wrap2() {
  const posts = allPosts().filter((p) => p.status === "published");
  const lead = posts.find((p) => p.featured) ?? posts[0];
  if (!lead) return null;
  const [second, third, ...more] = posts.filter((p) => p !== lead);
  const news = live.news ? allStories().slice(0, 4) : [];
  const newest = posts[0].published.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <div className="wrap" style={{ display: "flex", flexDirection: "column" }}>
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", paddingBottom: "10px" }}>
        <span className="mono">03 · Updates itself every time I publish</span>
        <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <span className="dot" />
          Live
        </span>
      </div>
      <div className="np reveal" style={{ textAlign: "center", padding: "22px 0 14px" }}>
        <h2 className="disp big-h" style={{ fontSize: "104px", lineHeight: ".9", letterSpacing: "-.055em" }}>The Latest</h2>
      </div>
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", padding: "10px 0", borderTop: "1px solid #0E0E0E", borderBottom: "3px solid #0E0E0E" }}>
        <span className="kick">The Om Jade blog</span>
        <span className="kick">{newest}</span>
        <span className="kick">AI, explained · Free to read</span>
      </div>
      <div className="np-grid reveal" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.7fr) minmax(0,1fr) minmax(0,1fr)", paddingTop: "28px" }}>
        <Link href={lead.url} className="col lead" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span className="kick">
            <span style={{ background: "#C8F542", padding: "3px 8px" }}>Top story</span>
            {` · ${categories[lead.category].name}`}
          </span>
          <span className="np-h" style={{ fontSize: "46px", letterSpacing: "-.035em", lineHeight: "1.02" }}>{lead.title}</span>
          <Thumb kind={thumbOf[lead.category]} slug={lead.slug} />
          <p className="dek" style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A3B3F" }}>{lead.dek}</p>
          <span style={meta}>By Om Jade · {lead.readMinutes} min read</span>
        </Link>
        <div className="col" style={{ display: "flex", flexDirection: "column" }}>
          {second && <Story post={second} thumb first />}
          {third && <Story post={third} dek />}
        </div>
        <div className="col" style={{ display: "flex", flexDirection: "column" }}>
          <span className="kick" style={{ paddingBottom: "12px" }}>Also new</span>
          {more.slice(0, 3).map((p) => <Story key={p.slug} post={p} />)}
          <Link href={`/store/${featuredProduct.slug}`} className="story">
            <Kick>In the store</Kick>
            <span className="np-h" style={{ fontSize: "19px" }}>{featuredProduct.name}</span>
          </Link>
          <Link href="/blog" className="story" style={{ borderBottom: "1px solid #0E0E0E" }}>
            <span className="np-h" style={{ fontSize: "17px" }}>Read every post →</span>
          </Link>
        </div>
      </div>
      {news.length > 2 && (
        <div className="ai-n reveal">
          <div className="ai-n-h"><h3 className="np-h">New in AI</h3><Link href="/news">All AI news →</Link></div>
          <ul>
            {news.map((s) => (
              <li key={s.slug}><Link href={`/news/${s.desk}/${s.slug}`}><Kick>{desks[s.desk].tag} · {s.published.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}</Kick><b>{s.headline}</b></Link></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
