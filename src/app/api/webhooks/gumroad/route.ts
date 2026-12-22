import { NextResponse, type NextRequest } from "next/server";
import { captureSale } from "@/server/capture";
import { secretOk } from "@/server/guard";

// Gumroad "ping" on every sale and refund (form-encoded).
export async function POST(req: NextRequest) {
  if (!secretOk(new URL(req.url).searchParams.get("token"), process.env.GUMROAD_WEBHOOK_SECRET)) return NextResponse.json({ ok: false }, { status: 401 });
  const f = await req.formData().catch(() => null);
  const get = (k: string) => String(f?.get(k) ?? "").trim();
  const id = get("sale_id"), email = get("email").toLowerCase();
  if (!id || !email) return NextResponse.json({ ok: false, error: "missing sale_id or email" }, { status: 400 });
  if (get("test") === "true") return NextResponse.json({ ok: true, note: "test ping" });
  const yes = (k: string) => get(k) === "true";
  await captureSale({
    id, email,
    name: get("full_name") || null,
    product: get("product_name") || "Unknown product",
    cents: Math.max(0, Math.round(Number(get("price")) || 0)),
    currency: (get("currency") || "usd").toUpperCase(),
    status: yes("refunded") ? "refunded" : yes("disputed") ? "disputed" : "paid",
    raw: Object.fromEntries([...(f?.entries() ?? [])].filter(([, v]) => typeof v === "string")),
  });
  return NextResponse.json({ ok: true });
}
