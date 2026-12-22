import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph } from "@/lib/seo";
import "./legal.css";

export type Section = { h: string; p: (string | { list: string[] })[] };

export default function LegalPage({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: Section[] }) {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: title, path }]))} />
      <SiteHeader />
      <main id="main" className="legal oj-wrap">
        <nav aria-label="Breadcrumb" className="legal-crumb">
          <Link href="/">Home</Link> / <span>{title}</span>
        </nav>
        <span className="legal-mono">Last updated {updated}</span>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        {sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((x, i) =>
              typeof x === "string" ? <p key={i}>{x}</p> : <ul key={i}>{x.list.map((li) => <li key={li}>{li}</li>)}</ul>,
            )}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
