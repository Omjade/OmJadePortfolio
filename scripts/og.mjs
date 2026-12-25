// Renders share images (1200x630) in the brand fonts with the installed Edge/Chrome.
// Usage: node scripts/og.mjs [blog [slug ...]]  -> public/og/<name>.png and one per post in public/og/blog/ ("blog": posts only, slugs: just those)
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const cards = [
  { name: "home", kicker: "Real AI, built and explained", title: "AI & Tech Content Creator and Agentic AI Engineer", photo: true },
  { name: "about", kicker: "About", title: "Om Jade builds AI agents and explains AI in plain words", photo: true },
  { name: "portfolio", kicker: "Portfolio", title: "Generative AI Engineer: projects, experience and research", photo: true },
  { name: "contact", kicker: "Contact", title: "Brand partnerships, AI projects and speaking", photo: false },
  { name: "labs", kicker: "Jade AI Labs", title: "AI agents that run your busywork", photo: false, dark: true },
  { name: "community", kicker: "Modern AI Society", title: "Use AI. Don't just read about it.", photo: false },
  { name: "store", kicker: "The store", title: "The tools I use, packed for you", photo: false },
  { name: "claude-pack", kicker: "Claude Video Editing Skills Pack", title: "Edit Reels with Claude. $29, one time.", photo: false },
  { name: "default", kicker: "omjade.com", title: "Real AI, built and explained", photo: true },
];

const paths = { "learn-ai": "learn", "ai-for-business": "business", "build-in-public": "build" };
const names = { "learn-ai": "Learn AI", "ai-for-business": "AI for Business", tools: "Tools", tutorials: "Tutorials", careers: "Careers", "build-in-public": "Build in Public" };
const posts = fs.readdirSync("content/blog").filter((f) => f.endsWith(".md")).map((f) => {
  const m = parse(fs.readFileSync(`content/blog/${f}`, "utf8").split(/^---\r?$/m)[1]);
  return { name: `blog/${f.replace(".md", "")}`, slug: f.replace(".md", ""), href: `/blog/${paths[m.category] ?? m.category}/${f.replace(".md", "")}`, kicker: names[m.category], title: m.title };
});
if (process.argv[2] === "blog") cards.length = 0;
const only = process.argv.slice(3);
if (only.length) posts.splice(0, posts.length, ...posts.filter((p) => only.includes(p.slug)));

const photo = "data:image/jpeg;base64," + fs.readFileSync("public/images/om-jade-portrait.jpg").toString("base64");
const html = (c) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#fff;font-family:'Inter Tight';color:#0E0E0E;overflow:hidden}
.c{position:relative;width:1200px;height:630px;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.logo{font:800 40px/1 'Inter Tight';letter-spacing:-.05em}.logo i{color:#C8F542;font-style:normal}
.k{font:500 20px 'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase;color:#55575C;margin-bottom:22px}
h1{margin:0;font:800 ${c.art ? 60 : c.photo ? 68 : 84}px/1 'Inter Tight';letter-spacing:-.04em;text-wrap:balance;max-width:${c.art ? 600 : c.photo ? 720 : 1000}px}
h1 span{background:linear-gradient(transparent 60%,#C8F542 60%)}
${c.dark ? "body{background:#07110E;color:#EFEBE1}h1 span{background:none;color:#6FDCAE}.u,.k{color:#A8B7B0}" : ""}
.u{font:500 22px 'JetBrains Mono';color:#0E0E0E}
.p{position:absolute;right:56px;top:70px;width:330px;height:500px}
.p .bg{position:absolute;inset:30px -16px -16px 30px;background:#C8F542;border-radius:999px 999px 30px 30px}
.p .im{position:absolute;inset:0;border-radius:999px 999px 30px 30px;overflow:hidden;background:#1C1D20}
.p img{width:100%;height:100%;object-fit:cover;object-position:center 22%}
.a{position:absolute;right:56px;top:135px;width:440px;height:360px;border-radius:32px;border:2px solid #0E0E0E;object-fit:cover}
</style></head><body><div class="c">
<div class="logo">${c.dark ? "jade ai labs" : "omjade"}<i>.</i></div>
<div><div class="k">${c.kicker}</div><h1>${c.title.replace(/^(\S+\s\S+)/, "<span>$1</span>")}</h1></div>
<div class="u">omjade.com${c.dark ? "/labs" : ""}</div>
${c.photo ? `<div class="p"><div class="bg"></div><div class="im"><img src="${photo}"></div></div>` : ""}${c.art ? `<img class="a" src="${c.art}">` : ""}
</div></body></html>`;

fs.mkdirSync("public/og/blog", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true }).catch(() => chromium.launch({ channel: "chrome", headless: true })).catch(() => chromium.launch({ headless: true }));
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join("public/og", `${c.name}.png`), type: "png" });
}
// Post images: the title next to the post's own drawing, taken from its card on the running site.
const base = process.env.OG_BASE || "http://localhost:3300";
const site = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
await site.goto(`${base}/blog`, { waitUntil: "load" });
const drawAt = () => site.addStyleTag({ content: "section{content-visibility:visible!important}.niche .th{height:300px!important;border:0!important}.niche .pc{transition:none!important}.th.pa{width:367px!important;height:300px!important}" });
await drawAt();
for (const c of posts) {
  const own = site.locator(`.niche-grid a.pc[href="${c.href}"] .th`);
  if (!(await own.count())) { await site.goto(`${base}${c.href.replace(/\/[^/]+$/, "")}`, { waitUntil: "load" }); await drawAt(); }
  const th = (await own.count()) ? own : site.locator(`a.pc[href="${c.href}"] .th`).first();
  const img = (await th.screenshot()).toString("base64");
  await page.setContent(html({ ...c, photo: false, art: `data:image/png;base64,${img}` }), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join("public/og", `${c.name}.png`), type: "png" });
}
await browser.close();
console.log(`${cards.length + posts.length} share images in public/og`);
