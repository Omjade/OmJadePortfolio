import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Crumb, Cta, Faq, LabsShell } from "@/components/labs/LabsKit";
import { getGuide, guides } from "@/content/labs";
import { faqLd, labsId } from "@/lib/labs-seo";
import { breadcrumbs, graph, pageMeta, personId } from "@/lib/seo";
import { absolute } from "@/lib/site";
import "@/designs/labs-service/labs-service.css";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  return g ? pageMeta({ title: g.seoTitle, description: g.description, path: `/labs/guides/${g.slug}`, type: "article", image: "/og/labs.png" }) : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const url = absolute(`/labs/guides/${g.slug}`);
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "Article", headline: g.h1, description: g.description, url, mainEntityOfPage: url, image: absolute("/og/labs.png"), datePublished: g.updated, dateModified: g.updated, author: { "@id": personId, "@type": "Person", name: "Om Jade", url: absolute("/about") }, publisher: { "@id": labsId, "@type": "Organization", name: "Jade AI Labs" } },
          faqLd(g.faq),
          breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Cost guides", path: "/labs/guides" }, { name: g.name, path: `/labs/guides/${g.slug}` }]),
        )}
      />
      <LabsShell current="/labs/guides">
        <Crumb items={[{ name: "Cost guides", href: "/labs/guides" }, { name: g.name }]} />
        <div className="wrap">
          <article className="lt-guide">
            <h1 className="disp big">{g.h1}</h1>
            <span style={{ fontSize: "14px", color: "#8DA098" }}>By Om Jade · Updated {new Date(g.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</span>
            <p className="lt-lead" style={{ maxWidth: "none", fontSize: "20px", color: "#EFEBE1" }}>{g.answer}</p>
            {g.sections.map((s) => (
              <section key={s.h} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h2>{s.h}</h2>
                {s.p?.map((p) => <p key={p}>{p}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                {s.table && (
                  <div className="lt-tbl" tabIndex={0} role="region" aria-label={s.h}>
                    <table>
                      <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((d) => <td key={d}>{d}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
        <Faq title="Cost questions" items={g.faq} />
        <Cta title="Want a fixed number for your case?" text="Tell us the task in a 30-minute call. You get a written plan and a fixed quote." />
      </LabsShell>
    </>
  );
}
