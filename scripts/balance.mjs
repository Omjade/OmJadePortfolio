// Flags page blocks with an empty side: compares the free space left and right of what is
// actually drawn in each section. Usage: node scripts/balance.mjs <base> <width> <path...>
import { chromium } from "playwright-core";
const [, , base, width, ...paths] = process.argv;
const b = await chromium.launch({ channel: "msedge" }).catch(() => chromium.launch());
const page = await b.newPage({ viewport: { width: Number(width), height: 1000 }, reducedMotion: "reduce" });
for (const p of paths) {
  await page.goto(base + p, { waitUntil: "load" });
  await page.addStyleTag({ content: "*{content-visibility:visible!important}" });
  const out = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth, res = [];
    const blocks = [...document.querySelectorAll("main section, main article, main > div, header, footer")].filter((e) => !e.parentElement.closest("section, article, footer"));
    for (const s of blocks) {
      if (s.querySelector(":scope > section, :scope > div > section, :scope > * > * > section")) continue;
      let l = vw, r = 0;
      const w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
      const add = (q) => { if (q.width > 1 && q.height > 1 && q.right > 0 && q.left < vw) { l = Math.min(l, q.left); r = Math.max(r, q.right); } };
      for (let n = w.nextNode(); n; n = w.nextNode()) { if (!n.textContent.trim() || n.parentElement.closest(".sr,.sr-only,[popover]")) continue; const g = document.createRange(); g.selectNodeContents(n); for (const q of g.getClientRects()) add(q); }
      for (const e of s.querySelectorAll("*")) { if (e.closest("[popover]")) continue; const c = getComputedStyle(e); if (/^(IMG|svg|INPUT|TEXTAREA|VIDEO)$/.test(e.tagName) || (c.borderTopWidth !== "0px" && c.borderRightWidth !== "0px") || (c.backgroundColor !== "rgba(0, 0, 0, 0)" && e.getBoundingClientRect().width < vw - 40)) add(e.getBoundingClientRect()); }
      const L = Math.round(l), R = Math.round(vw - r);
      if (r > 0 && Math.abs(L - R) > vw * 0.09) res.push(`${L}|${R} "${s.innerText.trim().replace(/\s+/g, " ").slice(0, 46)}"`);
    }
    return res;
  });
  console.log(`${p}${out.length ? "\n   " + out.join("\n   ") : "  balanced"}`);
}
await b.close();
