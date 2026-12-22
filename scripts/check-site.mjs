// Crawls the site from the homepage and checks every internal page:
// status, title/description length, canonical, share image, one <h1>, valid JSON-LD,
// duplicate titles/descriptions, broken internal links, and links to pages that are not live.
// Usage: node scripts/check-site.mjs [baseUrl=http://localhost:3300]
const base = (process.argv[2] || "http://localhost:3300").replace(/\/$/, "");
const start = ["/", "/links", "/thanks", "/this-page-does-not-exist", "/robots.txt", "/sitemap.xml", "/llms.txt", "/manifest.webmanifest"];
const seen = new Map(); // path -> result
const queue = [...start];
const problems = [];
const titles = new Map(), descs = new Map();

const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`, "i")) || [])[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function check(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  const r = { path, status: res.status, links: [] };
  seen.set(path, r);
  const expected404 = path === "/this-page-does-not-exist";
  if (expected404) { if (res.status !== 404) problems.push(`${path}: expected 404, got ${res.status}`); }
  else if (res.status >= 300 && res.status < 400) { r.redirect = res.headers.get("location"); return; }
  else if (res.status !== 200) { problems.push(`${path}: status ${res.status}`); return; }
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html")) return;
  const html = await res.text();
  if (expected404) return;
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const descTag = html.match(/<meta name="description" content="[^"]*"/);
  const desc = descTag ? decode(attr(descTag[0], "content")) : "";
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const og = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) problems.push(`${path}: no <title>`);
  else if (title.length > 60 && !noindex) problems.push(`${path}: title ${title.length} chars: ${title}`);
  if (!noindex) {
    if (!desc) problems.push(`${path}: no description`);
    else if (desc.length < 120 || desc.length > 160) problems.push(`${path}: description ${desc.length} chars`);
    if (!canon) problems.push(`${path}: no canonical`);
    if (!og) problems.push(`${path}: no og:image`);
    if (titles.has(title)) problems.push(`${path}: same title as ${titles.get(title)}`); else titles.set(title, path);
    if (descs.has(desc)) problems.push(`${path}: same description as ${descs.get(desc)}`); else descs.set(desc, path);
  }
  if (h1 !== 1) problems.push(`${path}: ${h1} <h1> elements`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${path}: invalid JSON-LD`); }
  }
  if (/\[[A-Z][^\]]{2,40}\]/.test(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").match(/<body[\s\S]*/)?.[0] || "")) {
    const m = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").match(/\[[A-Z][^\]]{2,40}\]/);
    if (m) problems.push(`${path}: placeholder text ${m[0]}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    let href = decode(m[1]);
    if (/^(mailto:|tel:|https?:\/\/(?!localhost))/.test(href)) continue;
    if (href.startsWith("#")) { if (href === "#") problems.push(`${path}: link to "#"`); continue; }
    href = href.replace(base, "");
    const clean = href.split("#")[0].split("?")[0] || "/";
    r.links.push(clean);
    if (!seen.has(clean) && !queue.includes(clean) && !clean.startsWith("/_next") && !clean.startsWith("/api/")) queue.push(clean);
  }
}

const t0 = Date.now();
while (queue.length) {
  const batch = queue.splice(0, 6);
  await Promise.all(batch.map((p) => (seen.has(p) ? null : check(p).catch((e) => problems.push(`${p}: ${e.message}`)))));
}
const pages = [...seen.values()].filter((r) => r.status === 200);
// orphans: pages nothing links to (except the start pages)
const linkedTo = new Set(pages.flatMap((p) => p.links));
for (const p of pages) if (!start.includes(p.path) && !linkedTo.has(p.path)) problems.push(`${p.path}: no internal links point here`);
console.log(`${seen.size} addresses checked in ${((Date.now() - t0) / 1000).toFixed(1)}s: ${pages.map((p) => p.path).join(" ")}`);
console.log(problems.length ? problems.map((p) => "PROBLEM " + p).join("\n") : "no problems found");
process.exit(problems.length ? 1 : 0);
