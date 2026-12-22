import { requireAdmin } from "@/server/admin";
import { pageNumbers } from "@/server/analysis";
import { allPosts } from "@/content/blog";
import { countries, guides, industries, services } from "@/content/labs";
import { categories, hubs } from "@/content/taxonomy";

export const dynamic = "force-dynamic";
const Len = ({ n, min, max }: { n: number; min: number; max: number }) => <span className={`adm-tag${n < min || n > max ? " red" : ""}`}>{n} {n < min ? "too short" : n > max ? "too long" : "good"}</span>;

export default async function Seo() {
  await requireAdmin();
  const n = await pageNumbers(30);
  const get = (p: string) => n.get(p) ?? { views: 0, search: 0, signups: 0 };
  const labs = [...services, ...industries, ...countries].map((x) => ({ ...x, path: `/labs/${x.slug}` })).concat(guides.map((x) => ({ ...x, path: `/labs/guides/${x.slug}` })) as never[]);
  return (
    <>
      <h1>SEO and GEO</h1>
      <p className="adm-muted">Each post with everything search engines and AI answers read. Views, search visits and signups are for the last 30 days. Rankings are in Google Search Console, not here.</p>
      {allPosts().map((p) => {
        const s = get(p.url);
        const rows: [string, React.ReactNode][] = [
          ["Title", p.title],
          ["Slug", <a key="a" href={p.url}>{p.url}</a>],
          ["Category", `${categories[p.category].name} · Hub: ${hubs[p.hub].name}`],
          ["Reading time", `${p.readMinutes} min · ${p.words.toLocaleString("en-GB")} words`],
          ["Author name", "Om Jade"], ["Author title", "Agentic AI Engineer"],
          ["Excerpt", p.dek],
          ["SEO description", <span key="d">{p.description} <Len n={p.description.length} min={120} max={160} /></span>],
          ["Featured media alt", p.imageAlt],
          ["Meta title", <span key="t">{p.seoTitle} <Len n={p.seoTitle.length} min={25} max={60} /></span>],
          ["Primary keyword", <b key="k">{p.primaryKeyword}</b>],
          [`Related keywords (${p.secondaryKeywords.length})`, p.secondaryKeywords.join(" · ")],
          [`Geo-targeted keywords (${p.geoKeywords.length})`, p.geoKeywords.join(" · ")],
          [`Reader questions (${p.faq.length})`, p.faq.map((f) => f.q).join(" ")],
          ["Sources", p.sources.length],
        ];
        return (
          <details key={p.slug} className="adm-panel adm-post">
            <summary><b>{p.title}</b>{p.status === "draft" && <span className="adm-tag off">draft</span>}<span className="adm-muted">{s.views} views · {s.search} from search and AI · {s.signups} signups</span></summary>
            <table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
          </details>
        );
      })}
      <section className="adm-panel">
        <h2>Jade AI Labs pages</h2>
        <table>
          <thead><tr><th>Page</th><th>Primary keyword</th><th>Meta title</th><th>Views</th><th>Search and AI</th></tr></thead>
          <tbody>{labs.map((x) => <tr key={x.path}><td><a href={x.path}>{x.name}</a></td><td>{x.keyword}</td><td>{x.seoTitle}</td><td>{get(x.path).views}</td><td>{get(x.path).search}</td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}
