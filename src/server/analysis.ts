import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "./db/client";
import { rowsOf } from "./admin";
import { services } from "./services";
import { allPosts } from "@/content/blog";
import { nextSteps } from "@/lib/insights";

type N = { k: string; n: number };
const day = sql`(created_at AT TIME ZONE 'Asia/Kolkata')::date`;

// Everything /admin/analysis shows, for the last `days` days and the same length before it.
export async function analyse(days: number) {
  const db = await getDb();
  const q = async <T,>(s: ReturnType<typeof sql>) => rowsOf<T>(await db.execute(s));
  const since = sql`now() - make_interval(days => ${days}::int)`;
  const before = sql`now() - make_interval(days => ${days * 2}::int)`;
  const totals = await q<{ k: string; now: number; prev: number }>(sql`
    SELECT 'visits' k, count(*) FILTER (WHERE created_at > ${since})::int now, count(*) FILTER (WHERE created_at <= ${since})::int prev FROM visits WHERE entry AND created_at > ${before}
    UNION ALL SELECT 'views', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM visits WHERE kind = 'view' AND created_at > ${before}
    UNION ALL SELECT 'clicks', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM visits WHERE kind = 'click' AND created_at > ${before}
    UNION ALL SELECT 'signups', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM events WHERE kind = 'signup' AND created_at > ${before}
    UNION ALL SELECT 'messages', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM messages WHERE created_at > ${before}
    UNION ALL SELECT 'audits', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM messages WHERE source = 'labs-audit' AND created_at > ${before}
    UNION ALL SELECT 'bookings', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM bookings WHERE created_at > ${before}
    UNION ALL SELECT 'sales', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM sales WHERE status = 'paid' AND created_at > ${before}
    UNION ALL SELECT 'members', count(*) FILTER (WHERE created_at > ${since})::int, count(*) FILTER (WHERE created_at <= ${since})::int FROM events WHERE kind = 'member' AND created_at > ${before}`);
  const t = Object.fromEntries(totals.map((r) => [r.k, { now: Number(r.now), prev: Number(r.prev) }]));
  const daily = await q<{ d: string; views: number; visits: number }>(sql`
    SELECT to_char(g, 'YYYY-MM-DD') d, coalesce(v.views, 0)::int views, coalesce(v.visits, 0)::int visits
    FROM generate_series((now() AT TIME ZONE 'Asia/Kolkata')::date - ${days - 1}::int, (now() AT TIME ZONE 'Asia/Kolkata')::date, interval '1 day') g
    LEFT JOIN (SELECT ${day} d, count(*) views, count(*) FILTER (WHERE entry) visits FROM visits WHERE kind = 'view' AND created_at > ${since} - interval '1 day' GROUP BY 1) v ON v.d = g::date
    ORDER BY g`);
  const by = (col: "channel" | "referrer" | "campaign" | "country" | "device") => q<N>(sql`
    SELECT coalesce(${sql.raw(col)}, 'Unknown') k, count(*)::int n FROM visits WHERE entry AND created_at > ${since} ${col === "campaign" || col === "referrer" ? sql`AND ${sql.raw(col)} IS NOT NULL` : sql``} GROUP BY 1 ORDER BY n DESC, k LIMIT 10`);
  const [channels, referrers, campaigns, countries, devices] = [await by("channel"), await by("referrer"), await by("campaign"), await by("country"), await by("device")];
  const pages = await q<{ path: string; views: number; visits: number; signups: number; messages: number; clicks: number }>(sql`
    SELECT v.path, count(*) FILTER (WHERE v.kind = 'view')::int views, count(*) FILTER (WHERE v.entry)::int visits, count(*) FILTER (WHERE v.kind = 'click')::int clicks,
      (SELECT count(*) FROM events e WHERE e.kind = 'signup' AND e.page = v.path AND e.created_at > ${since})::int signups,
      (SELECT count(*) FROM messages m WHERE m.page = v.path AND m.created_at > ${since})::int messages
    FROM visits v WHERE v.created_at > ${since} GROUP BY v.path ORDER BY views DESC, v.path LIMIT 200`);
  const clicks = await q<N & { path: string }>(sql`SELECT target k, path, count(*)::int n FROM visits WHERE kind = 'click' AND created_at > ${since} GROUP BY 1, 2 ORDER BY n DESC LIMIT 15`);
  const buttons = await q<N & { path: string }>(sql`SELECT target k, path, count(*)::int n FROM visits WHERE kind = 'button' AND created_at > ${since} GROUP BY 1, 2 ORDER BY n DESC LIMIT 25`);
  const leads = await q<{ page: string; kind: string; first: string | null; came: string | null; n: number }>(sql`
    SELECT coalesce(page, '/') page, kind, utm->>'first_page' "first", utm->>'came_from' came, count(*)::int n FROM events WHERE kind IN ('signup', 'contact') AND created_at > ${since} GROUP BY 1, 2, 3, 4 ORDER BY n DESC LIMIT 25`);
  const areaRows = await q<{ area: string; views: number; visits: number; clicks: number }>(sql`
    SELECT area, count(*) FILTER (WHERE kind = 'view')::int views, count(*) FILTER (WHERE entry)::int visits, count(*) FILTER (WHERE kind = 'click')::int clicks FROM visits WHERE created_at > ${since} GROUP BY area`);
  const formRows = await q<{ page: string; kind: string; n: number }>(sql`SELECT coalesce(page, '/') page, kind, count(*)::int n FROM events WHERE kind IN ('signup', 'contact') AND created_at > ${since} GROUP BY 1, 2`);
  const outTo = await q<N>(sql`SELECT CASE WHEN target LIKE '%skool.com' THEN 'skool' WHEN target LIKE '%gumroad.com' THEN 'gumroad' ELSE 'other' END k, count(*)::int n FROM visits WHERE kind = 'click' AND created_at > ${since} GROUP BY 1`);
  const [open] = await q<{ n: number; hours: number; failed: number }>(sql`
    SELECT count(*)::int n, coalesce(extract(epoch FROM now() - min(created_at)) / 3600, 0)::float hours, (SELECT count(*) FROM outbox WHERE status = 'failed')::int failed FROM messages WHERE status = 'new'`);
  const area = (a: string) => areaRows.find((r) => r.area === a) ?? { area: a, views: 0, visits: 0, clicks: 0 };
  const out = (k: string) => Number(outTo.find((r) => r.k === k)?.n ?? 0);
  const posts = allPosts().filter((p) => p.status === "published");
  const weak = pages.find((p) => p.views >= 50 && !p.signups && !p.messages && !p.clicks);
  const steps = nextSteps({
    missing: services().filter((s) => s.need && !s.ok).map((s) => s.name),
    unanswered: Number(open?.n ?? 0), oldestHours: Number(open?.hours ?? 0), failed: Number(open?.failed ?? 0),
    visits: t.visits.now, prevVisits: t.visits.prev, signups: t.signups.now, days,
    topChannel: channels[0] && { name: channels[0].k, n: Number(channels[0].n) },
    weakPage: weak && { path: weak.path, views: weak.views },
    labsViews: area("labs").views, audits: t.audits.now + t.bookings.now,
    storeViews: area("store").views, storeClicks: out("gumroad"),
    communityViews: area("community").views, communityClicks: out("skool"),
    daysSincePost: posts.length ? Math.floor((Date.now() - posts[0].published.getTime()) / 86_400_000) : 99,
  });
  return { t, daily, channels, referrers, campaigns, countries, devices, pages, clicks, buttons, leads, area, formRows, out, steps };
}

export async function pageNumbers(days: number) {
  const db = await getDb();
  const since = sql`now() - make_interval(days => ${days}::int)`;
  const rows = rowsOf<{ path: string; views: number; search: number; signups: number }>(await db.execute(sql`
    SELECT v.path, count(*) FILTER (WHERE v.kind = 'view')::int views, count(*) FILTER (WHERE v.channel IN ('Search', 'AI answers'))::int search,
      (SELECT count(*) FROM events e WHERE e.kind = 'signup' AND e.page = v.path AND e.created_at > ${since})::int signups
    FROM visits v WHERE v.created_at > ${since} GROUP BY v.path`));
  return new Map(rows.map((r) => [r.path, r]));
}
