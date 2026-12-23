// Draws the logos used in emails with the site's own logo font and style (site must be running): node scripts/email-logos.mjs
import fs from "node:fs";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ deviceScaleFactor: 4, javaScriptEnabled: false });
await page.goto("http://localhost:3300/labs", { waitUntil: "load" });
fs.mkdirSync("public/email", { recursive: true });
for (const [file, text] of [["om", "omjade"], ["labs", "jade ai labs"], ["society", "modern ai society"]]) {
  await page.evaluate((t) => {
    const css = getComputedStyle(document.querySelector(".lk-logo"));
    const dot = getComputedStyle(document.querySelector(".lk-logo i"));
    const span = document.createElement("span");
    span.id = "mail-logo";
    span.style.cssText = `display:inline-block;font:${css.font};letter-spacing:${css.letterSpacing};line-height:32px;height:32px;padding:0 3px;white-space:nowrap;color:#F7F4EC`;
    span.innerHTML = `${t}<i style="font-style:normal;color:${dot.color}">.</i>`;
    document.documentElement.style.zoom = "1";
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
    document.body.replaceChildren(span);
  }, text);
  const box = await page.locator("#mail-logo").boundingBox();
  await page.locator("#mail-logo").screenshot({ path: `public/email/${file}.png`, omitBackground: true });
  console.log(file, Math.round(box.width), Math.round(box.height));
  await page.goto("http://localhost:3300/labs", { waitUntil: "load" });
}
await browser.close();
