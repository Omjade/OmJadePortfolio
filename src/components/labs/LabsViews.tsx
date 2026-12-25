import Link from "next/link";
import Call from "@/designs/labs-service/Call";
import { countries, guides, getIndustry, industries, labsName, type Country, type Industry, type Service } from "@/content/labs";
import { postsFor } from "@/content/connect";
import { live } from "@/lib/sections";
import Pic from "@/components/Pic";
import sizes from "@/lib/image-sizes.json";
import { AnyUseCase, Crumb, Cta, Faq, Head, LinkCards, Process } from "./LabsKit";
import "@/designs/labs-service/labs-service.css";

const topIndustries = industries.filter((x) => ["healthcare", "real-estate", "ecommerce", "restaurants", "law-firms", "home-services", "education", "manufacturing"].includes(x.id!));
const photo = (slug: string) => (`/images/industries/${slug}.jpg` in sizes ? `/images/industries/${slug}.jpg` : undefined);
// The first projects written with each country page, matched to their industry page.
const words: [RegExp, string][] = [
  [/dental/i, "dental-clinics"], [/clinic|health|medical/i, "healthcare"], [/trade|home service/i, "home-services"], [/letting|estate|property agenc/i, "real-estate"], [/property/i, "property-management"],
  [/account|trustee/i, "accounting-firms"], [/tax|law/i, "law-firms"], [/professional/i, "law-firms"], [/online|shop.*distrib|commerce/i, "ecommerce"], [/hotel|hospitality|touris|tour /i, "hotels-and-travel"], [/restaurant/i, "restaurants"],
  [/fashion|beauty/i, "retail-stores"], [/shops/i, "ecommerce"], [/school|institute|training/i, "education"], [/manufactur/i, "manufacturing"], [/farm|distributor/i, "wholesale-and-distribution"], [/insurance/i, "insurance"], [/financ|fintech/i, "financial-services"],
  [/logistics/i, "logistics"], [/recruit/i, "recruitment"], [/software/i, "saas"], [/sales|bpo|support/i, "enterprise-and-public-sector"],
];
const industryOf = (t: string) => words.find(([r]) => r.test(t))?.[1] ?? "industries";

// We build the content system; Blaze Vista Studio edits the videos.
const MadeForYou = () => (
  <section className="wrap reveal lt-made" style={{ paddingBottom: "var(--sec)" }}>
    <div>
      <h2 className="disp">Rather have the videos <span className="lime">made for you?</span></h2>
      <p>Blaze Vista Studio is a creative studio that edits Reels, Shorts, YouTube videos, podcasts and ads for creators and brands, and designs thumbnails and motion graphics.</p>
      <a href="https://blazevistastudio.com/?utm_source=omjade&utm_medium=site&utm_campaign=ai-content" className="btn b-line" target="_blank" rel="noopener">Visit Blaze Vista Studio <span className="ar" aria-hidden="true">→</span></a>
    </div>
  </section>
);

export function ServiceView({ s }: { s: Service }) {
  return (
    <>
      <Crumb items={[{ name: "Services", href: "/labs/services" }, { name: s.name }]} />
      <section className="wrap lt-hero">
        <div>
          <span className="mono rise">{s.keyword}</span>
          <h1 className="disp rise d1 big">{s.h1[0]}<span className="lime">{s.h1[1]}</span></h1>
          <p className="rise d2 lt-lead">{s.intro}</p>
          <span className="rise d2" style={{ fontSize: "14px", color: "#8DA098" }}><b style={{ color: "#EFEBE1" }}>Right for:</b> {s.rightFor}</span>
          <div className="rise d3 lt-row">
            <a href="#build" className="btn b-lime">See what we build <span className="ar" aria-hidden="true">↓</span></a>
            <Link href="/labs/guides" className="btn b-line">What it costs</Link>
          </div>
        </div>
        <div className="rise d2"><Call title={s.chat.title} lines={s.chat.lines} /></div>
      </section>
      <section className="white" style={{ padding: "var(--sec) 0" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Head kicker="Problems it solves" title="Does this sound like your week?" />
          {s.pains.map((p) => (
            <div className="po reveal" key={p.pain}>
              <span className="pain">&quot;{p.pain}&quot;</span>
              <span className="mono" style={{ textAlign: "center", color: "#07110E" }} aria-hidden="true">→</span>
              <span className="out">{p.out}<em>{p.em}</em></span>
            </div>
          ))}
        </div>
      </section>
      <section id="build" className="wrap lt-col" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)" }}>
        <Head kicker="What we build" title={s.kindsTitle} />
        <div className="kinds reveal">
          {s.kinds.map((k, i) => (
            <div className="kind" key={k.t}>
              <span className="mono lime">0{i + 1}</span>
              <h3 className="disp" style={{ fontSize: "28px", letterSpacing: "-.02em", margin: 0 }}>{k.t}</h3>
              <span style={{ fontSize: "15px", lineHeight: 1.55, color: "#A8B7B0" }}>{k.d}</span>
            </div>
          ))}
        </div>
      </section>
      {s.slug === "ai-content" && <MadeForYou />}
      <Process />
      <section className="paper" style={{ padding: "var(--sec) 0" }}>
        <div className="wrap lt-two">
          <div className="reveal lt-h">
            <span className="mono">Fits these industries</span>
            <p className="inds" style={{ margin: 0, fontSize: "38px" }}>
              {topIndustries.map((x, i) => <span key={x.slug}>{i > 0 && <i> / </i>}<Link href={`/labs/${x.slug}`}>{x.name}</Link></span>)}
            </p>
          </div>
          <div className="reveal lt-h">
            <span className="mono">Example stack · we work with any tool</span>
            <p style={{ margin: 0, fontFamily: "var(--f-tight)", fontWeight: 700, fontSize: "22px", lineHeight: 1.5, color: "#2E463C" }}>{s.stack}</p>
          </div>
        </div>
      </section>
      {s.slug !== "custom-ai-solutions" && <AnyUseCase />}
      <Faq title={s.faqTitle} items={s.faq} />
      <Reads kind="service" id={s.slug} />
      <section className="wrap reveal lt-row lt-mid" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)", alignItems: "center" }}>
        <span className="mono" style={{ paddingRight: "8px" }}>Related</span>
        {s.related.map((r) => <Link key={r} href={`/labs/${getIndustry(r)?.slug ?? r}`} className="btn b-line" style={{ minHeight: "44px" }}>{labsName(r)}</Link>)}
        {guides.map((g) => <Link key={g.slug} href={`/labs/guides/${g.slug}`} className="btn b-line" style={{ minHeight: "44px" }}>{g.name}</Link>)}
      </section>
      <Cta title={s.cta} text={s.ctaText} />
    </>
  );
}

export function IndustryView({ x }: { x: Industry }) {
  return (
    <>
      <Crumb items={[{ name: "Industries", href: "/labs/industries" }, { name: x.name }]} />
      <section className="wrap lt-hero">
        <div>
          <h1 className="disp rise d1 big">AI automation agency for <span className="lime">{x.who}</span></h1>
          <p className="rise d2 lt-lead">{x.intro}</p>
          <span className="rise d2" style={{ fontSize: "14px", color: "#8DA098" }}><b style={{ color: "#EFEBE1" }}>Right for:</b> {x.rightFor}</span>
          <div className="rise d3 lt-row"><a href="#uses" className="btn b-lime">See the use cases <span className="ar" aria-hidden="true">↓</span></a></div>
        </div>
        <div className="rise d2 lt-shot">
          {photo(x.id!) && <Pic src={photo(x.id!)!} alt="" sizes="(max-width: 1000px) 100vw, 560px" preload />}
          <div className="lt-chat">
            <span className="mono" style={{ color: "#4C5D55" }}>{x.chatTitle} · example</span>
            <span>{x.chat[0]}</span>
            <span className="me">{x.chat[1]}</span>
          </div>
        </div>
      </section>
      <section id="uses" className="white" style={{ padding: "var(--sec) 0" }}>
        <div className="wrap lt-col">
          <Head kicker="Top use cases" title={x.usesTitle} />
          <div className="reveal lt-grid3" style={{ borderTop: "1px solid #07110E" }}>
            {x.uses.map((u, i) => (
              <div className="lt-card" key={u.t}>
                <span className="mono">0{i + 1}</span>
                <h3 className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em", margin: 0 }}>{u.t}</h3>
                <span style={{ fontSize: "15px", lineHeight: 1.55, color: "#2E463C" }}>{u.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap lt-two" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)" }}>
        <div className="reveal lt-h" style={{ gap: "22px" }}>
          <span className="mono">Example return</span>
          <h2 className="disp big">{x.roiTitle}</h2>
          <p className="roi" style={{ margin: 0 }}>
            <span>{x.roi.a}</span>{x.roi.at}<span>{x.roi.b}</span>{x.roi.bt}<span>{x.roi.c}</span>{x.roi.ct}
            <span style={{ background: "#6FDCAE", color: "#07110E", border: 0 }}>{x.roi.r}</span>
          </p>
          <span style={{ fontSize: "13px", color: "#8DA098" }}>Example numbers, not a client result. Your free audit uses your own data.</span>
        </div>
        <div className="reveal lt-h" style={{ gap: "22px" }}>
          <span className="mono">{x.toolsTitle}</span>
          <div className="lt-row" style={{ gap: "10px" }}>{x.tools.map((t) => <span key={t} className="btn b-line" style={{ minHeight: "44px", cursor: "default" }}>{t}</span>)}</div>
          <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "#A8B7B0" }}>We connect to what you have. No new system for your team to learn.</p>
        </div>
      </section>
      <section className="paper" style={{ padding: "var(--sec) 0" }}>
        <div className="wrap lt-two">
          <Head kicker={x.trustLabel} title={x.trustTitle} />
          <div className="reveal">
            {x.trust.map(([b, t]) => (
              <div className="chk" key={b} style={{ borderColor: "#C7D1CB" }}>
                <span style={{ fontFamily: "var(--f-mono)", fontWeight: 600 }} aria-hidden="true">✓</span>
                <span style={{ fontSize: "17px", lineHeight: 1.55 }}><b>{b}</b> {t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {x.niches && (
        <section className="wrap lt-col" style={{ paddingTop: "var(--sec)" }}>
          <Head kicker="Fields we cover" title={`Made for your kind of business.`} />
          <ul className="lt-niche reveal">
            {x.niches.map((n) => <li key={n.t}><Link href={`/labs/contact?industry=${x.slug}&need=${encodeURIComponent(n.t)}`}><b>{n.t}</b><span>{n.d}</span></Link></li>)}
          </ul>
        </section>
      )}
      <AnyUseCase title={`Need something else for ${x.who.replace(/\.$/, "")}? We build that too.`} />
      <Faq title={x.faqTitle} items={x.faq} />
      <Reads kind="industry" id={x.id} />
      <section className="wrap reveal lt-row lt-mid" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)", alignItems: "center" }}>
        <span className="mono" style={{ paddingRight: "8px" }}>Related</span>
        {["custom-ai-solutions", "ai-agents", "ai-automation"].map((r) => <Link key={r} href={`/labs/${r}`} className="btn b-line" style={{ minHeight: "44px" }}>{labsName(r)}</Link>)}
        {industries.filter((o) => o.group === x.group && o.id !== x.id).slice(0, 4).map((o) => <Link key={o.slug} href={`/labs/${o.slug}`} className="btn b-line" style={{ minHeight: "44px" }}>{o.name}</Link>)}
      </section>
      <Cta label={x.ctaLabel} title={x.cta} text={x.ctaText} />
    </>
  );
}

export function CountryView({ c }: { c: Country }) {
  return (
    <>
      <Crumb items={[{ name: "Locations", href: "/labs/locations" }, { name: c.name }]} />
      <section className="wrap lt-center" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)" }}>
        <h1 className="disp rise d1 big">AI automation agency <span className="lime">{c.place}.</span></h1>
        <p className="rise d2 lt-lead">{c.intro}</p>
      </section>
      <section className="white" style={{ padding: "var(--sec) 0" }}>
        <div className="wrap lt-col">
          <Head kicker="Working together" title={`What matters ${c.place}.`} />
          <div className="reveal lt-grid3" style={{ borderTop: "1px solid #07110E", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
            {c.facts.map((f) => (
              <div className="lt-card" key={f.t}>
                <h3 className="disp" style={{ fontSize: "24px", margin: 0 }}>{f.t}</h3>
                <span style={{ fontSize: "16px", lineHeight: 1.6, color: "#2E463C" }}>{f.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap lt-col" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)" }}>
        <Head kicker="Where to start" title={`Good first projects ${c.place}.`} />
        <LinkCards cols={3} items={c.starts.map((x) => ({ t: x.t, d: x.d, href: `/labs/${getIndustry(x.to ?? industryOf(x.t))?.slug ?? "industries"}` }))} />
        <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.7, color: "#C7D1CB", maxWidth: "820px", textAlign: "center", alignSelf: "center" }}>
          {c.cities.length > 1
            ? `We work remotely with teams in ${c.cities.slice(0, -1).join(", ")} and ${c.cities.at(-1)}, and everywhere in between.`
            : `We work remotely with teams across ${c.cities[0]}.`}
        </p>
      </section>
      <Process />
      <AnyUseCase title="Have a different use case? We build that too." />
      <Faq title={`Working with us ${c.place}`} items={c.faq} />
      <p className="wrap" style={{ textAlign: "center", fontSize: "13px", color: "#8DA098", margin: "0 auto" }}>{c.note}</p>
      <section className="wrap reveal lt-row lt-mid" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)", alignItems: "center" }}>
        <span className="mono" style={{ paddingRight: "8px" }}>Services</span>
        {["custom-ai-solutions", "ai-agents", "ai-automation", "ai-consulting"].map((r) => <Link key={r} href={`/labs/${r}`} className="btn b-line" style={{ minHeight: "44px" }}>{labsName(r)}</Link>)}
      </section>
      <Cta title="What would you hand over first?" text="Tell us in 30 minutes. You leave with a written plan, whether you hire us or not." />
    </>
  );
}

// Plain-English posts about the topic, and the community for people who want to build it themselves.
function Reads({ kind, id }: { kind: "service" | "industry" | "country"; id?: string }) {
  const items = [
    ...postsFor(kind, id, live.community ? 2 : 3).map((p) => ({ t: p.title, d: p.takeaways[0], href: p.url })),
    ...(live.community ? [{ t: "Rather learn to build it yourself?", d: "Modern AI Society is Om Jade's online AI community. Learn AI tools, automation and agents step by step.", href: "/community" }] : []),
  ];
  if (items.length < 2) return null;
  return (
    <section className="wrap lt-col" style={{ paddingTop: "var(--sec)" }}>
      <Head kicker="Free to read" title="Understand it before you buy it." />
      <LinkCards cols={3} items={items} />
    </section>
  );
}

type HubItem = { href: string; t: string; d: string };
export function HubView({ name, title, intro, items, groups, cols }: { name: string; title: [string, string]; intro: string; items?: HubItem[]; groups?: { name: string; items: HubItem[] }[]; cols?: 3 | 4 }) {
  return (
    <>
      <Crumb items={[{ name }]} />
      <section className="wrap lt-center" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)" }}>
        <h1 className="disp rise d1 big">{title[0]}<span className="lime">{title[1]}</span></h1>
        <p className="rise d2 lt-lead">{intro}</p>
      </section>
      <section className="wrap lt-groups">
        {items && <LinkCards items={items} cols={cols} />}
        {groups?.map((g) => <div key={g.name} className="lt-group"><h2 className="disp">{g.name}</h2><LinkCards items={g.items} cols={3} /></div>)}
      </section>
      <AnyUseCase />
      <Cta title="Not sure where to start?" text="Tell us what eats your team's time. We'll point you to the best first step." />
    </>
  );
}

export const locationItems = countries.map((c) => ({ href: `/labs/${c.slug}`, t: c.name, d: c.cities.length > 1 ? c.cities.slice(0, 6).join(", ") : "Remote work across the whole city." }));
