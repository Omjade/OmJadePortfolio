// Speed check like Lighthouse's phone test: 4x slower CPU, mobile network (150 ms, 1.6 Mbps down).
// Reports LCP, CLS, JavaScript and total bytes per page. Gate: LCP < 2.5 s, CLS < 0.1.
// Usage: node scripts/perf.mjs <baseUrl> [paths...]
import { chromium } from "playwright-core";

const [, , base = "http://localhost:3200", ...paths] = process.argv;
const list = paths.length ? paths : ["/", "/portfolio", "/about", "/contact", "/links"];
const browser = await chromium.launch({ channel: "msedge", headless: true }).catch(() => chromium.launch({ channel: "chrome", headless: true })).catch(() => chromium.launch({ headless: true }));
const rows = [];
let failed = false;
try {
  for (const p of list) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    // bytes actually transferred (compressed), per resource type
    let js = 0, total = 0, img = 0, font = 0;
    const types = new Map();
    cdp.on("Network.responseReceived", (e) => types.set(e.requestId, e.type));
    cdp.on("Network.loadingFinished", (e) => {
      const t = types.get(e.requestId);
      total += e.encodedDataLength;
      if (t === "Script") js += e.encodedDataLength;
      if (t === "Image") img += e.encodedDataLength;
      if (t === "Font") font += e.encodedDataLength;
    });
    await page.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      window.__lcpEl = "";
      new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__lcp = e.startTime; const el = e.element; window.__lcpEl = el ? `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} "${(el.textContent || el.currentSrc || "").trim().slice(0, 30)}" ${e.size}` : e.url; } }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    const t0 = Date.now();
    await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(2500);
    const m = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls, el: window.__lcpEl }));
    const pass = m.lcp < 2500 && m.cls < 0.1;
    if (!pass) failed = true;
    rows.push(`${pass ? "PASS" : "FAIL"} ${p.padEnd(12)} LCP ${(m.lcp / 1000).toFixed(2)} s  CLS ${m.cls.toFixed(3)}  JS ${(js / 1024).toFixed(0)} KB  img ${(img / 1024).toFixed(0)} KB  font ${(font / 1024).toFixed(0)} KB  total ${(total / 1024).toFixed(0)} KB  load ${((Date.now() - t0) / 1000).toFixed(1)} s  lcp-el ${m.el}`);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(rows.join("\n"));
process.exit(failed ? 1 : 0);
