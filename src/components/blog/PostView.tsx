import Link from "next/link";
import Pic from "@/components/Pic";
import PostCard from "./PostCard";
import AgentLoop from "./AgentLoop";
import TocSpy from "./TocSpy";
import AdSlot from "./AdSlot";
import AskAi from "@/components/ask/AskAi";
import FollowLine from "@/components/FollowLine";
import { CommunityMini, CommunityOffer, EmailOffer, LabsMini, LabsOffer, ProductCard } from "./Offers";
import { ReelCard } from "@/components/Reels";
import { reelFor } from "@/content/videos";
import { categories, categoryUrl, hubs } from "@/content/taxonomy";
import { agencyLinks } from "@/content/connect";
import type { Post } from "@/content/blog";

const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// Post page body (design 24), filled from content. The first offer fits what the post is about:
// business posts lead with Jade AI Labs, every other post with the community. Email comes mid-post,
// the second offer before the FAQ, the product in the side column.
export default function PostView({ post, relatedPosts }: { post: Post; relatedPosts: Post[] }) {
  const body = post.sections.filter((s) => s.title);
  const intro = post.sections.find((s) => !s.title);
  const mid = Math.max(1, Math.floor(body.length / 2));
  const cat = categories[post.category];
  const hub = hubs[post.hub];
  const business = cat.goal === "labs";
  const labs = <LabsOffer links={agencyLinks(post)} />;
  const [first, second] = business ? [labs, <CommunityOffer key="c" />] : [<CommunityOffer key="c" />, labs];
  const toc = [...body.map((s) => ({ id: s.id, title: s.title })), { id: "faq", title: "FAQ" }, { id: "bottom-line", title: "The bottom line" }];
  return (
    <>
      <div className="pw wrap">
        <aside className="rail" aria-label="On this page">
          <nav className="toc">
            <span className="mono">On this page</span>
            {toc.map((t, i) => (
              <a key={t.id} href={`#${t.id}`} className={i === 0 ? "on" : undefined}>
                {t.title}
              </a>
            ))}
            <div className="prog"><i /></div>
          </nav>
          <TocSpy />
        </aside>
        <article className="art">
          <nav className="bc mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link>{" / "}
            <Link href="/blog">Blog</Link>{" / "}
            <Link href={categoryUrl(post.category)}>{cat.name}</Link>
          </nav>
          <span className="pc-c">
            <i style={{ background: "#C8F542" }} />
            {cat.name} · Hub: <Link href={`/blog/topic/${post.hub}`}>{hub.name}</Link>
          </span>
          <h1 className="ph1">{post.title}</h1>
          <p className="dek">{post.dek}</p>
          <div className="byline">
            <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" sizes="48px" />
            <div>
              <b><Link href="/about" rel="author">Om Jade</Link></b>
              <small>
                Agentic AI Engineer · Updated <time dateTime={post.updatedAt.toISOString()}>{fmt(post.updatedAt)}</time> · {post.readMinutes} min read
              </small>
            </div>
          </div>
          {post.affiliate && <p className="aff-note">Some links in this post are affiliate links. If you buy through one, I may earn a commission at no extra cost to you. <Link href="/disclosure">How this works</Link></p>}
          <div className="kt">
            <span className="mono">Key takeaways</span>
            <ul>{post.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <AskAi />
          {post.diagram === "agent-loop" && <AgentLoop />}
          {post.hero && (
            <figure className="fig">
              <Pic src={post.hero.src} alt={post.hero.alt} preload sizes="(max-width: 760px) 100vw, 720px" />
              {post.hero.caption && <figcaption>{post.hero.caption}</figcaption>}
            </figure>
          )}
          {intro && <div className="prose" dangerouslySetInnerHTML={{ __html: intro.html }} />}
          <AdSlot place="afterIntro" />
          {body.map((s, i) => (
            <section key={s.id} className="prose-sec" aria-labelledby={s.id}>
              <h2 id={s.id}>{s.title}</h2>
              <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
              {i === 0 && first}
              {i === mid && <EmailOffer slug={post.slug} list={post.emailList} title={post.emailOffer} text={post.emailOfferText} />}
              {i === mid + 1 && i < body.length - 1 && <AdSlot place="middle" />}
              {i === body.length - 1 && i > mid && second}
            </section>
          ))}
          <h2 id="faq">FAQ</h2>
          <div className="faq">
            {post.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <h2 id="bottom-line">The bottom line</h2>
          <p>{post.summary}</p>
          {post.sources.length > 0 && (
            <div className="sources">
              <span className="mono">Sources</span>
              <ol>
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener">{s.title}</a>
                    {s.date && <span>, {s.date}</span>}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <AdSlot place="end" />
          <div className="author">
            <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" sizes="72px" />
            <div>
              <span className="mono">About the author</span>
              <b>Om Jade</b>
              <p>Agentic AI Engineer who builds AI agents and automations, and explains AI in plain words.</p>
              <Link href="/about" className="t-go">More about Om <span className="ar" aria-hidden="true">→</span></Link>
              <FollowLine business={business} />
            </div>
          </div>
          <div className="m-only">
            <ReelCard id={reelFor(cat.path).id} note="Watch" />
            <ProductCard small={false} />
          </div>
        </article>
        <aside className="rail r2" aria-label="From Om Jade">
          {business ? <LabsMini /> : <CommunityMini />}
          <ProductCard />
          <AdSlot place="side" />
          <ReelCard id={reelFor(cat.path).id} note="Watch" />
        </aside>
      </div>
      {relatedPosts.length > 0 && (
        <section className="sec soft">
          <div className="wrap">
            <div className="sh">
              <span className="k">Keep reading</span>
              <h2>Related posts</h2>
              <p>More from the {hub.name} hub.</p>
            </div>
            <div className="pgrid">
              {relatedPosts.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
