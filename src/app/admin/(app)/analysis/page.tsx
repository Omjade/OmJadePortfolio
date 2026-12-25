import Link from "next/link";
import { requireAdmin } from "@/server/admin";
import { analyse } from "@/server/analysis";
import { areaOf, areas, type Area } from "@/lib/visit";

export const dynamic = "force-dynamic";
const periods = [7, 30, 90, 365];
const num = (n: number) => n.toLocaleString("en-GB");
const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(a / b < 0.1 ? 1 : 0)}%` : "-");
const country = new Intl.DisplayNames(["en"], { type: "region" });
const levels = { now: "Do now", soon: "This week", grow: "To grow" };

function Change({ now, prev }: { now: number; prev: number }) {
  if (!prev) return <small className="adm-muted">{now ? "No earlier data" : "Nothing yet"}</small>;
  const d = Math.round(((now - prev) / prev) * 100);
  return <small className={d < 0 ? "adm-down" : d > 0 ? "adm-up" : "adm-muted"}>{d > 0 ? "▲ +" : d < 0 ? "▼ " : ""}{d}% vs before</small>;
}

function Bars({ title, rows, name = (k: string) => k, empty }: { title: string; rows: { k: string; n: number }[]; name?: (k: string) => string; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => Number(r.n))), sum = rows.reduce((a, r) => a + Number(r.n), 0);
  return (
    <section className="adm-panel">
      <h2>{title}</h2>
      {rows.length ? (
        <ul className="adm-bars">
          {rows.map((r) => (
            <li key={r.k} title={`${name(r.k)}: ${num(Number(r.n))} (${pct(Number(r.n), sum)})`}>
              <span>{name(r.k)}</span><b>{num(Number(r.n))}</b>
              <i><u style={{ width: `${(Number(r.n) / max) * 100}%` }} /></i>
            </li>
          ))}
        </ul>
      ) : <p className="adm-muted">{empty}</p>}
    </section>
  );
}

export default async function Analysis({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireAdmin();
  const want = Number((await searchParams).days);
  const days = periods.includes(want) ? want : 30;
  const a = await analyse(days);
  // up to 90 days: one bar a day; a year: one bar a week
  const size = days > 90 ? 7 : 1;
  const bars = Array.from({ length: Math.ceil(a.daily.length / size) }, (_, i) => {
    const part = a.daily.slice(i * size, i * size + size);
    return { d: part[0].d, views: part.reduce((s, r) => s + Number(r.views), 0), visits: part.reduce((s, r) => s + Number(r.visits), 0) };
  });
  const max = Math.max(1, ...bars.map((b) => b.views));
  const date = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const forms = (area: Area, kind: string) => a.formRows.filter((r) => r.kind === kind && areaOf(r.page) === area).reduce((s, r) => s + Number(r.n), 0);
  const goal: Record<Area, [string, number]> = {
    main: ["Messages", forms("main", "contact")],
    blog: ["Signups", forms("blog", "signup")],
    labs: ["Audit requests", a.t.audits.now + a.t.bookings.now],
    community: ["Clicks to Skool", a.out("skool")],
    store: ["Clicks to Gumroad", a.out("gumroad")],
  };
  const cards: [string, string][] = [["Visits", "visits"], ["Page views", "views"], ["Signups", "signups"], ["Messages", "messages"], ["Audit requests", "audits"], ["Bookings", "bookings"], ["Sales", "sales"], ["New members", "members"]];
  const funnel: [string, number][] = [["Visits", a.t.visits.now], ["Signups", a.t.signups.now], ["Messages and bookings", a.t.messages.now + a.t.bookings.now], ["Sales and new members", a.t.sales.now + a.t.members.now]];
  return (
    <>
      <div className="adm-head">
        <h1>Analysis</h1>
        <nav className="adm-seg" aria-label="Period">
          {periods.map((p) => <Link key={p} href={`/admin/analysis?days=${p}`} aria-current={p === days ? "page" : undefined}>{p === 365 ? "1 year" : `${p} days`}</Link>)}
        </nav>
      </div>

      <section className="adm-panel">
        <h2>What to do next</h2>
        {a.steps.length ? (
          <ol className="adm-steps">
            {a.steps.map((s) => (
              <li key={s.title}>
                <span className={`adm-tag ${s.level === "now" ? "red" : ""}`}>{levels[s.level]}</span>
                <div><b>{s.href ? <Link href={s.href}>{s.title}</Link> : s.title}</b><p>{s.why}</p></div>
              </li>
            ))}
          </ol>
        ) : <p className="adm-muted">Nothing urgent. Everything is answered and working.</p>}
      </section>

      <div className="adm-cards">
        {cards.map(([label, k]) => (
          <div key={k} className="adm-card"><span>{label}</span><b>{num(a.t[k].now)}</b><Change {...a.t[k]} /></div>
        ))}
      </div>

      <section className="adm-panel">
        <h2>Page views, one bar per {size === 1 ? "day" : "week"}</h2>
        <div className="adm-chart" role="img" aria-label={`Page views over the last ${days} days. Highest: ${max}. The numbers are in the table below.`}>
          <span className="adm-max">{num(max)}</span>
          <div className="adm-cols">
            {bars.map((b) => <div key={b.d} data-tip={`${date(b.d)}: ${num(b.views)} views, ${num(b.visits)} visits`}><i style={{ height: `${(b.views / max) * 100}%` }} /></div>)}
          </div>
          <div className="adm-x"><span>{date(bars[0].d)}</span><span>{date(bars[bars.length - 1].d)}</span></div>
        </div>
        <details><summary>Show as a table</summary>
          <table><thead><tr><th>{size === 1 ? "Day" : "Week from"}</th><th>Views</th><th>Visits</th></tr></thead>
            <tbody>{[...bars].reverse().map((b) => <tr key={b.d}><td>{date(b.d)}</td><td>{num(b.views)}</td><td>{num(b.visits)}</td></tr>)}</tbody></table>
        </details>
      </section>

      <section className="adm-panel">
        <h2>Your brands side by side</h2>
        <table>
          <thead><tr><th>Brand</th><th>Visits started</th><th>Page views</th><th>Outside clicks</th><th>Signups</th><th>Main goal</th><th>Goal per 100 views</th></tr></thead>
          <tbody>
            {(Object.keys(areas) as Area[]).map((k) => {
              const r = a.area(k), [name, n] = goal[k];
              return <tr key={k}><td><a href={areas[k].path}>{areas[k].name}</a><div className="adm-muted">{areas[k].about}</div></td><td>{num(r.visits)}</td><td>{num(r.views)}</td><td>{num(r.clicks)}</td><td>{num(forms(k, "signup"))}</td><td>{name}: <b>{num(n)}</b></td><td>{r.views ? ((n / r.views) * 100).toFixed(1) : "-"}</td></tr>;
            })}
          </tbody>
        </table>
      </section>

      <div className="adm-two">
        <Bars title="From visit to customer" rows={funnel.map(([k, n]) => ({ k, n }))} empty="No data yet." />
        <Bars title="Where visits come from" rows={a.channels} empty="No visits yet in this period." />
        <Bars title="Countries" rows={a.countries} name={(k) => { try { return k === "Unknown" ? k : country.of(k) ?? k; } catch { return k; } }} empty="No visits yet. Countries appear on the live site." />
        <Bars title="Devices" rows={a.devices} empty="No visits yet." />
        <Bars title="Sites that send people" rows={a.referrers} empty="No links from other sites yet." />
        <Bars title="Campaigns (utm tags)" rows={a.campaigns} empty="None yet. Add ?utm_source=instagram&utm_campaign=name to links you share." />
      </div>

      <section className="adm-panel">
        <h2>Pages</h2>
        <table>
          <thead><tr><th>Page</th><th>Views</th><th>Visits started</th><th>Signups</th><th>Messages</th><th>Outside clicks</th><th>Signup rate</th></tr></thead>
          <tbody>
            {a.pages.slice(0, 40).map((p) => <tr key={p.path}><td><a href={p.path}>{p.path}</a></td><td>{num(p.views)}</td><td>{num(p.visits)}</td><td>{num(p.signups)}</td><td>{num(p.messages)}</td><td>{num(p.clicks)}</td><td>{pct(p.signups, p.views)}</td></tr>)}
            {!a.pages.length && <tr><td colSpan={7} className="adm-muted">No visits yet in this period.</td></tr>}
          </tbody>
        </table>
      </section>

      <section className="adm-panel">
        <h2>Where leads come from</h2>
        <table>
          <thead><tr><th>Lead</th><th>Form was on</th><th>First page of the visit</th><th>Came from</th><th>Count</th></tr></thead>
          <tbody>
            {a.leads.map((l, i) => <tr key={i}><td>{l.kind === "signup" ? "Email signup" : "Message or audit"}</td><td>{l.page}</td><td>{l.first ?? "Unknown"}</td><td>{l.came ?? "Unknown"}</td><td>{num(Number(l.n))}</td></tr>)}
            {!a.leads.length && <tr><td colSpan={5} className="adm-muted">No signups or messages in this period.</td></tr>}
          </tbody>
        </table>
      </section>

      <section className="adm-panel">
        <h2>Button clicks to your offers</h2>
        <table>
          <thead><tr><th>Leads to</th><th>From page</th><th>Clicks</th></tr></thead>
          <tbody>
            {a.buttons.map((c) => <tr key={c.k + c.path}><td>{c.k}</td><td>{c.path}</td><td>{num(Number(c.n))}</td></tr>)}
            {!a.buttons.length && <tr><td colSpan={3} className="adm-muted">No clicks yet.</td></tr>}
          </tbody>
        </table>
      </section>

      <section className="adm-panel">
        <h2>Clicks to outside sites</h2>
        <table>
          <thead><tr><th>To</th><th>From page</th><th>Clicks</th></tr></thead>
          <tbody>
            {a.clicks.map((c) => <tr key={c.k + c.path}><td>{c.k}</td><td>{c.path}</td><td>{num(c.n)}</td></tr>)}
            {!a.clicks.length && <tr><td colSpan={3} className="adm-muted">No clicks yet.</td></tr>}
          </tbody>
        </table>
      </section>
      <p className="adm-muted">Counted without cookies, visitor IDs or stored IP addresses. A visit starts when someone arrives from outside the site. Your own visits, bots and people who opt out are not counted. Days follow Indian time.</p>
    </>
  );
}
