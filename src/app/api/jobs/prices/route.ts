import { NextResponse, type NextRequest } from "next/server";
import { offers } from "@/lib/site";
import { getDb } from "@/server/db/client";
import { requireCron } from "@/server/handle-form";
import { enqueue, processOutbox } from "@/server/outbox";

export const dynamic = "force-dynamic";

// Daily: compares the prices on the site with Gumroad and Skool, and emails Om when they differ.
async function page(url: string) {
  const r = await fetch(url, { signal: AbortSignal.timeout(15_000), headers: { "user-agent": "Mozilla/5.0 (price check)" }, cache: "no-store" });
  return r.ok ? await r.text() : "";
}

export async function GET(req: NextRequest) {
  const denied = requireCron(req);
  if (denied) return denied;
  const checks: { name: string; site: number; live: number | null }[] = [];
  for (const p of offers.products) {
    const html = await page(p.url).catch(() => "");
    const found = [...html.matchAll(/price_cents(?:&quot;|"):(\d+)/g)].map((m) => Number(m[1]) / 100);
    checks.push({ name: p.name, site: p.price, live: found.length ? (found.includes(p.price) ? p.price : found[0]) : null });
  }
  const sk = await page(offers.community.checkoutMonthly).catch(() => "");
  const m = sk.match(/displayPrice[^}]*?amount\\*":(\d+)/);
  checks.push({ name: offers.community.name, site: offers.community.monthly, live: m ? Number(m[1]) / 100 : null });
  const wrong = checks.filter((c) => c.live !== null && c.live !== c.site);
  if (wrong.length) {
    const id = await enqueue(await getDb(), "mail.alert", { subject: "Price mismatch on omjade.com", text: wrong.map((w) => `${w.name}: the site says $${w.site}, the checkout says $${w.live}.`).join("\n") }, `price-${new Date().toISOString().slice(0, 10)}`);
    if (id) await processOutbox({ ids: [id] });
  }
  return NextResponse.json({ ok: wrong.length === 0, checks });
}
