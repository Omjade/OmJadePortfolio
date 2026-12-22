// Screenshots and visible text of a page at several widths, using the installed Edge or Chrome.
// Usage: node scripts/shot.mjs <url> <outPrefix> [widths=390,820,1440] [--text] [--full]
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const [, , url, outPrefix, widthArg = "390,820,1440", ...flags] = process.argv;
if (!url || !outPrefix) {
  console.error("usage: node scripts/shot.mjs <url> <outPrefix> [widths] [--text] [--full]");
  process.exit(1);
}
const widths = widthArg.split(",").map(Number);
const wantText = flags.includes("--text");
const full = flags.includes("--full");
fs.mkdirSync(path.dirname(outPrefix), { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true }).catch(() => chromium.launch({ channel: "chrome", headless: true })).catch(() => chromium.launch({ headless: true }));
const problems = [];
try {
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: flags.includes("--motion") ? "no-preference" : "reduce" });
    if (process.env.SHOT_COOKIE) {
      const [name, ...rest] = process.env.SHOT_COOKIE.split("=");
      await page.context().addCookies([{ name, value: rest.join("="), url }]);
    }
    page.on("console", (m) => m.type() === "error" && problems.push(`[${w}] console: ${m.text()}`));
    page.on("pageerror", (e) => problems.push(`[${w}] pageerror: ${e.message}`));
    page.on("response", (r) => r.status() >= 400 && problems.push(`[${w}] ${r.status()} ${r.url()}`));
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    // draw every section, also those the browser would skip off screen
    await page.addStyleTag({ content: "section{content-visibility:visible!important}" });
    await page.waitForTimeout(700);
    // trigger scroll-driven reveals, then return to top
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) problems.push(`[${w}] sideways scroll: ${overflow}px`);
    // Layout check: overlapping text, text cut off by a container, text past the screen edge.
    const layout = await page.evaluate(() => {
      const out = [];
      const vw = window.innerWidth;
      const visible = (el) => {
        for (let e = el; e && e !== document.body; e = e.parentElement) {
          const cs = getComputedStyle(e);
          if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return false;
          if (e.getAttribute("aria-hidden") === "true" || e.classList.contains("sr") || e.classList.contains("sr-only") || e.classList.contains("skip-link")) return false;
          // content of a closed <details> is not shown
          if (e.parentElement && e.parentElement.tagName === "DETAILS" && !e.parentElement.open && e.tagName !== "SUMMARY") return false;
        }
        return true;
      };
      // intentionally moving or clipped strips (marquees, tickers) are skipped
      const scrollBox = (el) => { for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === "auto" || o === "scroll") return true; } return false; };
      const intentional = (el) => !!el.closest('[class*="mq"],[class*="marquee"],[class*="ticker"],[class*="tick"],[class^="logos"],[class*="lmq"],[data-clip-ok]') || scrollBox(el);
      const items = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent.trim() || !n.parentElement || !visible(n.parentElement) || intentional(n.parentElement)) continue;
        const r = document.createRange();
        r.selectNodeContents(n);
        for (const rect of r.getClientRects()) {
          if (rect.width < 2 || rect.height < 2) continue;
          // text shortened with an ellipsis only shows inside its box
          const pe = n.parentElement, pcs = getComputedStyle(pe);
          let { left, right } = rect;
          if (pcs.textOverflow === "ellipsis") { const pr = pe.getBoundingClientRect(); left = Math.max(left, pr.left); right = Math.min(right, pr.right); }
          items.push({ el: pe, t: n.textContent.trim().slice(0, 40), x: left, y: rect.top + scrollY, r: right, b: rect.bottom + scrollY });
        }
      }
      // past the screen edge
      // text inside a box that clips it (and the box itself fits the screen) can't stick out
      const clippedInside = (el) => {
        for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
          const cs = getComputedStyle(e);
          if (cs.overflowX === "hidden" || cs.overflowX === "clip") { const r = e.getBoundingClientRect(); return r.left >= -1 && r.right <= vw + 1; }
        }
        return false;
      };
      for (const it of items) if ((it.r > vw + 1 || it.x < -1) && !clippedInside(it.el)) out.push(`off-screen text "${it.t}" (${Math.round(it.x)} to ${Math.round(it.r)})`);
      // cut off by an ancestor that hides overflow
      for (const it of items) {
        for (let e = it.el; e && e !== document.body; e = e.parentElement) {
          const cs = getComputedStyle(e);
          if (cs.overflowX !== "visible" || cs.overflowY !== "visible") {
            const pr = e.getBoundingClientRect();
            const py = pr.top + scrollY;
            if (it.r > pr.right + 2 || it.x < pr.left - 2 || it.b > py + pr.height + 2 || it.y < py - 2) {
              if (cs.textOverflow !== "ellipsis") out.push(`cut-off text "${it.t}"`);
            }
            break;
          }
        }
      }
      // overlapping text from different elements (shrunk by 2px to ignore touching lines)
      const grid = new Map();
      const key = (x, y) => `${Math.floor(x / 200)},${Math.floor(y / 200)}`;
      items.forEach((it, i) => { const k = key(it.x, it.y); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); });
      const seen = new Set();
      items.forEach((a, i) => {
        const gx = Math.floor(a.x / 200), gy = Math.floor(a.y / 200);
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (const j of grid.get(`${gx + dx},${gy + dy}`) || []) {
          if (j <= i) continue;
          const b = items[j];
          if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
          const ox = Math.min(a.r, b.r) - Math.max(a.x, b.x), oy = Math.min(a.b, b.b) - Math.max(a.y, b.y);
          if (ox > 2 && oy > 2) { const k = `${a.t}|${b.t}`; if (!seen.has(k)) { seen.add(k); out.push(`overlap "${a.t}" with "${b.t}" at y=${Math.round(a.y)}`); } }
        }
      });
      // flex/grid children that run into each other (e.g. a column narrower than its icon)
      for (const c of document.querySelectorAll("body *")) {
        const d = getComputedStyle(c).display;
        if (!/flex|grid/.test(d) || !visible(c) || intentional(c)) continue;
        const kids = [...c.children].filter((k) => {
          const cs = getComputedStyle(k);
          return cs.position !== "absolute" && cs.position !== "fixed" && cs.display !== "none" && cs.display !== "contents" && visible(k);
        }).map((k) => ({ k, r: k.getBoundingClientRect() })).filter((o) => o.r.width > 0 && o.r.height > 0);
        for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
          const a = kids[i].r, b = kids[j].r;
          const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (ox > 2 && oy > 2) {
            const name = (k) => k.tagName.toLowerCase() + (k.className && typeof k.className === "string" ? "." + k.className.split(" ")[0] : "") + (k.textContent.trim() ? ` "${k.textContent.trim().slice(0, 24)}"` : "");
            out.push(`boxes overlap: ${name(kids[i].k)} and ${name(kids[j].k)} at y=${Math.round(a.top + scrollY)}`);
          }
        }
      }
      return [...new Set(out)];
    });
    for (const l of layout.slice(0, 25)) problems.push(`[${w}] ${l}`);
    if (layout.length > 25) problems.push(`[${w}] ...and ${layout.length - 25} more layout issues`);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    if (full && total > 14000) {
      // Chrome can't capture one image taller than ~16k px: capture pieces and join them.
      const pieces = [];
      for (let y = 0; y < total; y += 6000) {
        const h = Math.min(6000, total - y);
        pieces.push({ y, buf: await page.screenshot({ clip: { x: 0, y, width: w, height: h }, fullPage: true }) });
      }
      const sharp = (await import("sharp")).default;
      await sharp({ create: { width: w, height: total, channels: 3, background: "#fff" } })
        .composite(pieces.map((p) => ({ input: p.buf, top: p.y, left: 0 })))
        .png()
        .toFile(`${outPrefix}-${w}.png`);
    } else {
      await page.screenshot({ path: `${outPrefix}-${w}.png`, fullPage: full });
    }
    if (wantText && w === widths[widths.length - 1]) {
      const t = await page.evaluate(() => document.body.innerText);
      fs.writeFileSync(`${outPrefix}.txt`, t);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(problems.length ? problems.join("\n") : "no console errors, failed requests or sideways scroll");
