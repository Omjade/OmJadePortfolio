// Browser journeys. Without an address it starts the built site (npm run build first) on port 3200 with a
// throwaway database, so test people never reach the real one. Usage: node scripts/e2e.mjs [baseUrl]
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const base = (process.argv[2] || "http://localhost:3200").replace(/\/$/, "");
let server;
if (!process.argv[2]) {
  if (await fetch(base).then(() => true, () => false)) { console.error("Port 3200 is already in use."); process.exit(1); }
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3200"], { stdio: "ignore", env: { ...process.env, DATABASE_URL: "", KIT_API_KEY: "", RESEND_API_KEY: "", PGLITE_DIR: join(mkdtempSync(join(tmpdir(), "omjade-e2e-")), "db") } });
  for (let i = 0; i < 60 && !(await fetch(base).then((r) => r.ok, () => false)); i++) await new Promise((r) => setTimeout(r, 500));
  // Creating the empty test database can take 20 seconds; the live one already exists. Wait for it before timing any form.
  const ready = await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(60000) }).then((r) => r.ok, () => false);
  if (!ready) { console.error("The test database did not start."); server.kill(); process.exit(1); }
}
const results = [];
const ok = (name, pass, detail = "") => results.push(`${pass ? "PASS" : "FAIL"} ${name}${detail ? `: ${detail}` : ""}`);
const stamp = Date.now();

const browser = await chromium.launch({ channel: "msedge", headless: true }).catch(() => chromium.launch({ channel: "chrome", headless: true })).catch(() => chromium.launch({ headless: true }));
try {
  // 1. Home hero signup
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    await page.fill("#hero-email", `e2e-home-${stamp}@example.com`);
    await page.click("#hero-email ~ button[type=submit]");
    const status = page.locator("form:has(#hero-email) [role=status]");
    await status.filter({ hasText: /You're in/ }).waitFor({ timeout: 20000 }).catch(() => {});
    ok("home signup shows success", /You're in/.test(await status.innerText()), await status.innerText());
    // invalid email is caught in the browser
    await page.fill("#hero-email", "not-an-email");
    await page.click("#hero-email ~ button[type=submit]");
    ok("home signup rejects bad email", /valid email/.test(await status.innerText()));
    await page.close();
  }
  // 2. Contact form with ?topic=speaking pre-selected
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${base}/contact?topic=speaking`, { waitUntil: "networkidle" });
    const checked = await page.locator('input[name="topic"]:checked').getAttribute("value");
    ok("contact topic pre-selected from link", checked === "speaking", String(checked));
    await page.fill("#c-name", "E2E Tester");
    await page.fill("#c-email", `e2e-contact-${stamp}@example.com`);
    await page.fill("#c-org", "Test Studio");
    await page.fill("#c-msg", "This is an automated test message from the browser journey.");
    await page.click('form:has(#c-msg) button[type="submit"]');
    const status = page.locator("form:has(#c-msg) [role=status]");
    await status.filter({ hasText: /Thanks/ }).waitFor({ timeout: 20000 }).catch(() => {});
    ok("contact form sends", /Thanks/.test(await status.innerText()), await status.innerText());
    ok("contact form clears after sending", (await page.inputValue("#c-msg")) === "");
    await page.close();
  }
  // 3. Mobile menu opens, lists live pages and closes on navigation
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    const desktopNavHidden = !(await page.locator(".oj-header .oj-nav").isVisible());
    ok("phone hides desktop menu", desktopNavHidden);
    await page.click(".oj-menu-btn");
    const menu = page.locator("#oj-menu");
    await menu.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    ok("phone menu opens", await menu.isVisible());
    await menu.getByRole("link", { name: /About/ }).click();
    await page.waitForURL(/\/about$/, { timeout: 15000 }).catch(() => {});
    ok("menu link navigates", page.url().endsWith("/about"), page.url());
    ok("menu closes after navigating", !(await menu.isVisible()));
    await page.close();
  }
  // 4. Without JavaScript the signup still works (plain form post)
  {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${base}/`, { waitUntil: "load" });
    await page.fill("#nl-email", `e2e-nojs-${stamp}@example.com`);
    await page.click("#nl-email ~ button[type=submit]");
    await page.waitForURL(/\/thanks/, { timeout: 20000 }).catch(() => {});
    ok("no-JavaScript signup lands on thanks page", page.url().includes("/thanks?form=subscribe"), page.url());
    ok("thanks page says you're in", /You're in/.test(await page.locator("h1").innerText()));
    await ctx.close();
  }
  // 5. Admin is closed to visitors
  {
    const page = await browser.newPage();
    await page.goto(`${base}/admin/people`, { waitUntil: "load" });
    ok("admin redirects visitors to sign-in", page.url().endsWith("/admin/login"), page.url());
    await page.close();
  }
} finally {
  await browser.close();
  server?.kill();
}
console.log(results.join("\n"));
process.exit(results.some((r) => r.startsWith("FAIL")) ? 1 : 0);
