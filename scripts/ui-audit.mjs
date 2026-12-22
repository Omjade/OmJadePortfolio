// Colour contrast (axe-core), heading sizes and button heights per page.
// Usage: node scripts/ui-audit.mjs <base> <axe.min.js> <width> <path...>
import { chromium } from "playwright-core"; import fs from "node:fs";
const [, , base, axe, width, ...paths] = process.argv; const src = fs.readFileSync(axe, "utf8");
const b = await chromium.launch({ channel: "msedge" }).catch(() => chromium.launch());
const page = await b.newPage({ viewport: { width: Number(width), height: 1000 }, reducedMotion: "reduce" });
for (const p of paths) {
  await page.goto(base + p, { waitUntil: "load" });
  await page.addStyleTag({ content: "*{content-visibility:visible!important}" });
  await page.evaluate(src);
  const r = await page.evaluate(async () => {
    const x = await window.axe.run(document, { runOnly: ["color-contrast"] });
    const bad = new Map();
    for (const n of x.violations.flatMap((v) => v.nodes)) { const d = n.any[0]?.data || {}; const e = document.querySelector(n.target[0]); const par = e?.closest("[class]"); const k = `${d.fgColor}/${d.bgColor} ${d.contrastRatio} ${e?.tagName.toLowerCase()}.${(e?.className?.baseVal ?? e?.className ?? "").toString().split(" ")[0]} in .${(e?.parentElement?.className ?? "").toString().split(" ")[0]}`; if (!bad.has(k)) bad.set(k, (e?.textContent || "").trim().slice(0, 26)); }
    const vis = (e) => e.getBoundingClientRect().width > 0 && !e.closest("[popover],.sr-only");
    const sz = (sel) => [...new Set([...document.querySelectorAll(sel)].filter(vis).map((e) => Math.round(parseFloat(getComputedStyle(e).fontSize))))].join(",");
    const btn = [...new Set([...document.querySelectorAll(".btn,.oj-btn,.lk-btn,button")].filter(vis).map((e) => Math.round(e.getBoundingClientRect().height)))].join(",");
    return { bad: [...bad].map(([k, t]) => `${k} "${t}"`), h1: sz("main h1"), h2: sz("main h2"), h3: sz("main h3"), p: sz("main p"), btn };
  });
  console.log(`${p}  h1 ${r.h1} | h2 ${r.h2} | h3 ${r.h3} | p ${r.p} | buttons ${r.btn}`);
  for (const l of r.bad) console.log("   " + l);
}
await b.close();
