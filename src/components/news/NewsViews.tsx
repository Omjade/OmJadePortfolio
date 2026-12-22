import Link from "next/link";
import Pic from "@/components/Pic";
import DeskArt from "./DeskArt";
import SubscribeForm from "@/components/forms/SubscribeForm";
import { briefFor, days, desks, storiesInDesk, type DeskKey, type Story } from "@/content/news";
import { getPost } from "@/content/blog";
import { live } from "@/lib/sections";

const dayFmt = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const timeFmt = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
export const storyHref = (s: Story) => `/news/${s.desk}/${s.slug}`;

function Sources({ s, related = true }: { s: Story; related?: boolean }) {
  const post = s.related ? getPost(s.related) : undefined;
  return (
    <div className="lk2">
      {s.sources.map((src) => (
        <a key={src.url} href={src.url} className="ex" target="_blank" rel="noopener">{src.title}</a>
      ))}
      {related && post && <Link href={`/blog/${post.slug}`} className="in">Explainer: {post.title}</Link>}
    </div>
  );
}

export function StoryCard({ s, big }: { s: Story; big?: boolean }) {
  return (
    <article className={`ns${big ? " big" : ""}`}>
      <div className="ns-v"><DeskArt s={s} /><span className="ns-d">{desks[s.desk].tag}</span></div>
      <h3><Link href={storyHref(s)}>{s.headline}</Link></h3>
      <p>{s.whyItMatters}</p>
      <Sources s={s} />
      <span className="ns-m">
        <time dateTime={s.published.toISOString()}>{s.published.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}, {timeFmt(s.published)} UTC</time>
        {s.updated && <> · Updated {timeFmt(s.updated)}</>}
      </span>
    </article>
  );
}

export function BriefSignup() {
  const daily = live.dailyBrief;
  return (
    <section className="sec" id="brief">
      <div className="wrap nl-wrap">
        <span className="mono">{daily ? "Free, every morning" : "Free, every week"}</span>
        <h2>Get the {daily ? "brief" : "weekly roundup"} <span className="hl">in your inbox.</span></h2>
        <SubscribeForm list={daily ? "daily-brief" : "weekly"} source="news-brief" className="nl-form">
          <div className="brief-form">
            <label htmlFor="news-email" className="sr-only">Email address</label>
            <input id="news-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
            <button type="submit" className="btn dark">Subscribe free <span className="ar" aria-hidden="true">→</span></button>
          </div>
        </SubscribeForm>
        <p className="nl-note">Five checked stories, two sources each. Unsubscribe in one click.</p>
      </div>
    </section>
  );
}

const HowWeWrite = () => (
  <section className="sec soft">
    <div className="wrap">
      <div className="sh">
        <span className="k">How we write it</span>
        <h2>Checked before <span className="hl">it reaches you.</span></h2>
      </div>
      <div className="how3">
        <div><h3>Two sources</h3><p>Every story is checked against the official post, filing or release notes, plus one more reliable source.</p></div>
        <div><h3>Written for you</h3><p>Plain words, what it means for you, and one thing to try. No hype.</p></div>
        <div><h3>Dated and corrected</h3><p>Every story shows when it was published and updated. Mistakes are fixed and noted.</p></div>
      </div>
    </div>
  </section>
);

// /news: masthead, today's top story and brief, then each desk.
export function NewsHub() {
  const allDays = days();
  const today = allDays[0];
  const brief = today ? briefFor(today) : [];
  const top = brief[0];
  const issue = allDays.length;
  const latestUpdate = brief.reduce((d, s) => (s.updatedAt > d ? s.updatedAt : d), new Date(0));
  return (
    <>
      <section className="mast wrap">
        <div className="mast-top">
          {top?.sample && <span className="tpl">Samples</span>}
          <span className="mono">Vol. 1 · Issue {String(issue).padStart(3, "0")}</span>
          {top && <span className="mono">{dayFmt(top.published)}</span>}
          {top && <span className="mono">Updated {timeFmt(latestUpdate)} UTC</span>}
          <span className="live-n"><i />Live desk</span>
        </div>
        <h1 className="mast-h">AI <span className="hl">News</span></h1>
        <div className="mast-bot">
          <p>AI, tech, startups and Big Tech: what happened, why it matters to you, and how the new thing compares. Checked against two sources. By Om Jade.</p>
          <div className="mast-a">
            <a href="#brief" className="btn dark">{live.dailyBrief ? "Get the daily brief" : "Get the weekly roundup"} <span className="ar" aria-hidden="true">→</span></a>
          </div>
        </div>
        <nav className="desks" aria-label="News desks">
          <a href="#top" className="on">Today</a>
          {(Object.keys(desks) as DeskKey[]).filter((d) => storiesInDesk(d).length).map((d) => (
            <Link key={d} href={`/news/${d}`}>{desks[d].name}</Link>
          ))}
        </nav>
      </section>
      {top && (
        <section className="sec news-b" id="top">
          <div className="wrap nb">
            <div className="nb-main">
              <article className="top-s">
                <div className="ts-img">
                  {top.image ? <Pic src={top.image.src} alt={top.image.alt} preload sizes="(max-width: 900px) 100vw, 760px" /> : <><div className="ts-grid" /><span className="ts-logo"><DeskArt s={top} size={104} /></span></>}
                  <span className="ts-tag">Top story · {desks[top.desk].tag}</span>
                  {top.image && <span className="ts-cap">{top.image.credit}</span>}
                </div>
                <div className="ts-b">
                  <span className="ts-n">01</span>
                  <h2><Link href={storyHref(top)}>{top.headline}</Link></h2>
                  <p className="ts-d">{top.summary}</p>
                  <div className="w3">
                    <div><span className="mono">What happened</span><p>{top.whatHappened}</p></div>
                    <div><span className="mono">Why it matters</span><p>{top.whyItMatters}</p></div>
                    {top.tryThis && <div><span className="mono">Try this</span><p>{top.tryThis}</p></div>}
                  </div>
                  <div className="src-l"><span>Verified with:</span></div>
                  <Sources s={top} />
                </div>
              </article>
            </div>
            <aside className="side">
              <div className="s-box dark">
                <span className="mono">Today&apos;s brief · {brief.length} {brief.length === 1 ? "story" : "stories"}</span>
                <ol>
                  {brief.map((s, i) => (
                    <li key={s.slug}><b>{String(i + 1).padStart(2, "0")}</b><span><Link href={storyHref(s)}>[{desks[s.desk].tag}] {s.headline}</Link></span></li>
                  ))}
                </ol>
                <a href="#brief" className="btn lime">{live.dailyBrief ? "Get it every morning" : "Get the weekly roundup"} <span className="ar" aria-hidden="true">→</span></a>
              </div>
            </aside>
          </div>
        </section>
      )}
      {(Object.keys(desks) as DeskKey[]).map((d) => {
        const list = storiesInDesk(d).filter((s) => s !== top).slice(0, 3);
        if (!list.length) return null;
        return (
          <section key={d} className="desk" id={d}>
            <div className="wrap">
              <div className="desk-h">
                <div>
                  <span className="mono">Desk</span>
                  <h2>{desks[d].name}</h2>
                  <p>{desks[d].intro}</p>
                </div>
                <div className="desk-r">
                  <Link href={`/news/${d}`} className="t-go">All {desks[d].name} news <span className="ar" aria-hidden="true">→</span></Link>
                </div>
              </div>
              {d === "big-tech" ? (
                <div className="bt">
                  {list.map((s) => (
                    <Link key={s.slug} href={storyHref(s)} className="bt-c">
                      <span className="bt-l" />
                      <div>
                        <b>{s.company ?? desks[d].tag}</b>
                        <p>{s.headline}</p>
                        <small>{s.published.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })} · {s.sources[0].title}</small>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="dg3">{list.map((s, i) => <StoryCard key={s.slug} s={s} big={i === 0} />)}</div>
              )}
            </div>
          </section>
        );
      })}
      <HowWeWrite />
      <BriefSignup />
    </>
  );
}

// Desk, day and week lists.
export function StoryList({ kicker, title, intro, stories, crumb }: { kicker: string; title: string; intro: string; stories: Story[]; crumb: string }) {
  return (
    <>
      <section className="mast wrap mast-list">
        <nav className="mono crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/news">AI News</Link> / <span>{crumb}</span></nav>
        <span className="mono">{kicker}</span>
        <h1 className="mast-h mast-h-s">{title}</h1>
        <div className="mast-bot"><p>{intro}</p></div>
      </section>
      <section className="desk">
        <div className="wrap"><div className="dg3">{stories.map((s, i) => <StoryCard key={s.slug} s={s} big={i === 0} />)}</div></div>
      </section>
      <BriefSignup />
    </>
  );
}

// One story.
export function StoryView({ s, more }: { s: Story; more: Story[] }) {
  return (
    <>
      <article className="wrap story">
        <nav className="mono crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/news">AI News</Link> / <Link href={`/news/${s.desk}`}>{desks[s.desk].name}</Link>
        </nav>
        <span className="ns-d">{desks[s.desk].tag}{s.sample ? " · Sample" : s.status === "draft" ? " · Draft" : ""}</span>
        <h1>{s.headline}</h1>
        <p className="ts-d">{s.summary}</p>
        <p className="ns-m">
          By <Link href="/about" rel="author">Om Jade</Link> · <time dateTime={s.published.toISOString()}>{dayFmt(s.published)}, {timeFmt(s.published)} UTC</time>
          {s.updated && <> · Updated <time dateTime={s.updated.toISOString()}>{timeFmt(s.updated)} UTC</time></>}
        </p>
        {s.image && (
          <figure className="story-fig">
            <Pic src={s.image.src} alt={s.image.alt} preload sizes="(max-width: 900px) 100vw, 820px" />
            <figcaption>{s.image.credit}</figcaption>
          </figure>
        )}
        <div className="w3">
          <div><span className="mono">What happened</span><p>{s.whatHappened}</p></div>
          <div><span className="mono">Why it matters</span><p>{s.whyItMatters}</p></div>
          {s.tryThis && <div><span className="mono">Try this</span><p>{s.tryThis}</p></div>}
        </div>
        {s.html && <div className="story-body" dangerouslySetInnerHTML={{ __html: s.html }} />}
        <div className="src-l"><span>Verified with:</span></div>
        <Sources s={s} />
      </article>
      {more.length > 0 && (
        <section className="desk">
          <div className="wrap">
            <div className="desk-h"><div><span className="mono">More from the desk</span><h2>{desks[s.desk].name}</h2></div></div>
            <div className="dg3">{more.map((m) => <StoryCard key={m.slug} s={m} />)}</div>
          </div>
        </section>
      )}
      <BriefSignup />
    </>
  );
}
