import Link from "next/link";
import type { ReactNode } from "react";
import { countries, guides, industries, services } from "@/content/labs";
import { site } from "@/lib/site";
import LabsMenu from "./LabsMenu";
import "./labs-kit.css";

const nav = [
  { label: "Services", href: "/labs/services" },
  { label: "Industries", href: "/labs/industries" },
  { label: "Locations", href: "/labs/locations" },
  { label: "Cost guides", href: "/labs/guides" },
];

const Logo = () => (
  <Link href="/labs" className="lk-logo" aria-label="jade ai labs. home">
    jade ai labs<i>.</i>
  </Link>
);

// "Book a free AI audit" appears exactly twice per page: here and in the closing block.
export function LabsHeader({ current }: { current?: string }) {
  return (
    <header className="lk lk-hdr">
      <div className="lk-wrap">
        <Logo />
        <nav className="lk-nav" aria-label="Jade AI Labs">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current === n.href ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/labs/book" className="lk-btn">Book a free AI audit <span aria-hidden="true">→</span></Link>
        <button type="button" className="lk-menu-btn" popoverTarget="lk-menu" aria-label="Open menu">Menu</button>
      </div>
      <div id="lk-menu" className="lk-menu" popover="auto">
        <div className="lk-menu-top">
          <span className="lk-logo">jade ai labs<i>.</i></span>
          <button type="button" className="lk-menu-btn" style={{ display: "inline-flex" }} popoverTarget="lk-menu" popoverTargetAction="hide">Close</button>
        </div>
        <LabsMenu items={[{ label: "Jade AI Labs", href: "/labs" }, ...nav, { label: "Free audit", href: "/labs/book" }]} />
      </div>
    </header>
  );
}

export function LabsFooter() {
  const col = (title: string, items: { slug: string; name: string }[], base = "/labs") => (
    <div>
      <span className="lk-k">{title}</span>
      {items.map((s) => <Link key={s.slug} href={`${base}/${s.slug}`}>{s.name}</Link>)}
    </div>
  );
  return (
    <footer className="lk lk-ft">
      <div className="lk-wrap">
        <div className="lk-cols">
          <div>
            <Logo />
            <p>Jade AI Labs is a global AI agency that builds custom AI solutions end to end: agents, automation, software and whatever else your use case needs.</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          {col("Services", services)}
          {col("Industries", industries)}
          {col("Locations", countries.slice(0, 7))}
          <div>
            <span className="lk-k">More</span>
            <Link href="/labs/locations">All {countries.length} countries</Link>
            {guides.map((g) => <Link key={g.slug} href={`/labs/guides/${g.slug}`}>{g.name}</Link>)}
            <Link href="/labs/book">Free audit</Link>
          </div>
        </div>
        <Link href="/" className="lk-back">Built by Om Jade · Visit omjade.com <i aria-hidden="true">↗</i></Link>
        <div className="lk-big" aria-hidden="true" />
        <div className="lk-end">
          <div>© {new Date().getFullYear()} Jade AI Labs. A studio by <Link href="/about">Om Jade</Link>.</div>
          <span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Crumb({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="wrap crumb" aria-label="Breadcrumb">
      <Link href="/labs">Jade AI Labs</Link>
      {items.map((i) => <span key={i.name}>{" / "}{i.href ? <Link href={i.href}>{i.name}</Link> : i.name}</span>)}
    </nav>
  );
}

export const Head = ({ kicker, title }: { kicker: string; title: string }) => (
  <div className="reveal lt-h">
    <span className="mono">{kicker}</span>
    <h2 className="disp big">{title}</h2>
  </div>
);

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="wrap lt-two" style={{ paddingTop: "96px", paddingBottom: "56px" }}>
      <Head kicker="FAQ" title={title} />
      <div className="reveal">
        {items.map((f, i) => (
          <details className="qa" key={f.q} open={i === 0}>
            <summary>{f.q}<b aria-hidden="true">+</b></summary>
            <p>{f.a}</p>
          </details>
        ))}
        <div style={{ borderTop: "1px solid #1F342C" }} />
      </div>
    </section>
  );
}

export function Cta({ label = "Free AI audit", title, text }: { label?: string; title: string; text: string }) {
  return (
    <section id="book" className="wrap reveal" style={{ paddingTop: "40px", paddingBottom: "104px" }}>
      <div className="cta">
        <div className="ring" aria-hidden="true" />
        <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px", position: "relative" }}>
          <span className="mono" style={{ color: "#9FE3C4" }}>{label}</span>
          <h2 className="disp big">{title}</h2>
          <p style={{ margin: 0, fontSize: "18px", lineHeight: 1.6 }}>{text}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", position: "relative" }}>
          <Link href="/labs/book" className="btn b-ink" style={{ minHeight: "58px", fontSize: "16px" }}>
            Book a free AI audit <span className="ar" aria-hidden="true">→</span>
          </Link>
          <span style={{ fontSize: "13px", textAlign: "center" }}>30 minutes · no slides · a written plan after</span>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Week 0", "Audit", "We understand your use case, the goal and the rules it must follow."],
  ["Weeks 1 to 2", "Prototype", "A working version on your real examples."],
  ["Weeks 3 to 6", "Build", "Connected, tested on edge cases, hand-off rules in place."],
  ["Monthly", "Run", "Monitoring, fixes and new skills as you grow."],
];
export function Process() {
  return (
    <section style={{ borderTop: "1px solid #16271F", padding: "96px 0" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
        <Head kicker="Process and timeline" title="One team, from use case to live system." />
        <div className="proc reveal">
          {steps.map(([when, t, d], i) => (
            <div className="ps" key={t}>
              <span className="dot">0{i + 1}</span>
              <span className="mono lime">{when}</span>
              <span className="disp" style={{ fontSize: "26px" }}>{t}</span>
              <span style={{ fontSize: "15px", lineHeight: 1.55, color: "#A8B7B0" }}>{d}</span>
            </div>
          ))}
        </div>
        <p className="lt-note">Typical timing for a first project. Larger custom builds get their own schedule, in writing, with the quote.</p>
      </div>
    </section>
  );
}

// Says on every Labs page that the service list is a starting point, not a limit.
const asks = ["Internal tools", "Web apps and portals", "Document processing", "Data dashboards", "Smart search", "Customer products", "Reports", "Something new"];
export function AnyUseCase({ title = "Your use case isn't on the list? We build that too." }: { title?: string }) {
  return (
    <section className="wrap reveal lt-any-w">
      <div className="lt-any">
        <div className="lt-h">
          <span className="mono">Custom requests welcome</span>
          <h2 className="disp big">{title}</h2>
          <p>Our services are starting points, not limits. Tell us what you need, and one team plans, designs, builds, connects, launches and supports it, end to end.</p>
          <Link href="/labs/custom-ai-solutions" className="btn b-line">How custom projects work <span className="ar" aria-hidden="true">→</span></Link>
        </div>
        <ul aria-label="Examples of custom requests">{asks.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </section>
  );
}

export function LinkCards({ items }: { items: { href?: string; t: string; d: string }[] }) {
  return (
    <div className="lt-links">
      {items.map((x) => {
        const body: ReactNode = <><b>{x.t}</b><small>{x.d}</small></>;
        return x.href ? <Link key={x.t} href={x.href}>{body}</Link> : <div key={x.t}>{body}</div>;
      })}
    </div>
  );
}

// Page frame for every Labs template page.
export function LabsShell({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <>
      <LabsHeader current={current} />
      <main id="main" className="pg-labs-service"><div className="lab">{children}</div></main>
      <LabsFooter />
    </>
  );
}
