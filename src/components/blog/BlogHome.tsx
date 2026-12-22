import Link from "next/link";
import PostCard, { dotOf } from "./PostCard";
import { EmailOffer } from "./Offers";
import { allPosts, postsInHub } from "@/content/blog";
import { categories, hubs, type CategoryKey, type HubKey } from "@/content/taxonomy";
import { live } from "@/lib/sections";

// Blog home (design 23), filled from content. Sections with nothing in them are left out.
export default function BlogHome() {
  const posts = allPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const latest = rest.slice(0, 6);
  const business = posts.filter((p) => p.category === "ai-for-business").slice(0, 3);
  const path = posts.filter((p) => p.startHere).sort((a, b) => (a.startHere ?? 0) - (b.startHere ?? 0));
  const more = rest.slice(6, 12);
  const hubList = (Object.keys(hubs) as HubKey[]).map((k) => ({ key: k, posts: postsInHub(k) })).filter((h) => h.posts.length);
  const cats = (Object.keys(categories) as CategoryKey[]).filter((c) => posts.some((p) => p.category === c));
  return (
    <>
      <section className="bh wrap">
        <div className="bh-l">
          <span className="kick">The blog</span>
          <h1>
            AI, explained <span className="hl">and built.</span>
          </h1>
          <p className="lead">Guides, tutorials, tool tests, news and business playbooks. Written by an AI engineer who builds this every day.</p>
          <Link href="/search" className="search sm" aria-label="Search the blog">
            <span className="s-ic" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </span>
            <span className="typer" aria-hidden="true">
              {["what is an AI agent", "n8n tutorial", "ChatGPT vs Claude", "AI for small business", "AI engineer roadmap"].map((q, i) => (
                <span key={q} style={{ animationDelay: `${i * 3}s` }}>{q}</span>
              ))}
            </span>
            <span className="s-k">Search</span>
          </Link>
        </div>
        {featured && (
          <div className="bh-r">
            <PostCard post={featured} feat />
          </div>
        )}
      </section>
      {cats.length > 0 && (
        <div className="wrap">
          <nav className="catbar" aria-label="Topics">
            <Link href="/blog" className="on" aria-current="page">All</Link>
            {live.news && <Link href="/news"><i style={{ background: "#E5484D" }} />AI News</Link>}
            {cats.map((c) => (
              <Link key={c} href={`/blog/category/${c}`}>
                <i style={{ background: dotOf[c] }} />
                {categories[c].name}
              </Link>
            ))}
            {live.community && <Link href="/community"><i style={{ background: "#C8F542" }} />Community</Link>}
          </nav>
        </div>
      )}
      {latest.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <span className="k">Latest</span>
              <h2>Fresh <span className="hl">this week.</span></h2>
              <p>New guides and tutorials every week{live.dailyBrief ? ", and the AI brief every morning" : ""}.</p>
            </div>
            <div className="pgrid">{latest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}
      {hubList.length > 0 && (
        <section className="sec soft">
          <div className="wrap">
            <div className="sh">
              <span className="k">Topic hubs</span>
              <h2>Go deep on <span className="hl">one topic.</span></h2>
              <p>Each hub collects every guide, tutorial and comparison on one subject, in reading order.</p>
            </div>
            <div className="hubs">
              {hubList.map((h, i) => (
                <Link key={h.key} href={`/blog/topic/${h.key}`} className="hub">
                  <div className="hub-h">
                    <span className="hub-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mono">/blog/topic/{h.key}</span>
                  </div>
                  <h3>{hubs[h.key].name}</h3>
                  <ol>{h.posts.slice(0, 3).map((p) => <li key={p.slug}>{p.title}</li>)}</ol>
                  <span className="t-go">Open the hub <span className="ar" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      {business.length > 0 && (
        <section className="sec agsec">
          <div className="wrap">
            <div className="ag-h">
              <div>
                <span className="c-ag-l">jade ai labs<i style={{ color: "#6FDCAE", fontStyle: "normal" }}>.</i></span>
                <h2>AI for your business.</h2>
                <p>Playbooks for owners and teams: what to automate first, what it costs, and how it works in clinics, real estate, e-commerce and more.</p>
              </div>
              <Link href={live.labs ? "/labs?utm_source=omjade&utm_medium=blog&utm_campaign=labs&utm_content=blog-home" : "/contact?topic=ai-project"} className="btn ag">
                {live.labs ? "Book a free AI audit" : "Tell me about your project"} <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="pgrid">{business.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}
      {live.course && path.length > 0 && (
        <section className="sec">
          <div className="wrap st2">
            <div>
              <span className="k dotk">New to AI?</span>
              <h2>Start here. <span className="hl">Read in this order.</span></h2>
              <p className="cmp-p">Posts that take you from zero to your first working automation.</p>
              <EmailOffer slug="blog-start-here" list="course-7-days" title="Or get it as a free 7-day course" text="One short lesson a day, straight to your inbox." />
            </div>
            <ol className="path">
              {path.map((p, i) => (
                <li key={p.slug}>
                  <span className="pn">{i + 1}</span>
                  <div>
                    <b><Link href={`/blog/${p.slug}`}>{p.title}</Link></b>
                    <small>{categories[p.category].name} · {p.readMinutes} min</small>
                  </div>
                  <span className="ar" aria-hidden="true">→</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {more.length > 0 && (
        <section className="sec soft">
          <div className="wrap">
            <div className="sh">
              <span className="k">More to read</span>
              <h2>Tools, careers <span className="hl">and the community.</span></h2>
              <p>Every post ends with a free resource, so you leave with something you can use.</p>
            </div>
            <div className="pgrid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
