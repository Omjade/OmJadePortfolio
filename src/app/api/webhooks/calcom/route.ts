import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "node:crypto";
import { captureBooking } from "@/server/capture";
import { secretOk } from "@/server/guard";

type Payload = { triggerEvent?: string; payload?: { uid?: string; rescheduleUid?: string; title?: string; type?: string; startTime?: string; attendees?: { email?: string; name?: string }[] } };
const status: Record<string, string> = { BOOKING_CREATED: "booked", BOOKING_RESCHEDULED: "moved", BOOKING_CANCELLED: "cancelled" };

// Cal.com booking events, signed with CALCOM_WEBHOOK_SECRET (HMAC SHA-256 of the body).
export async function POST(req: NextRequest) {
  const secret = process.env.CALCOM_WEBHOOK_SECRET;
  const body = await req.text();
  if (!secret || !secretOk(req.headers.get("x-cal-signature-256"), createHmac("sha256", secret).update(body).digest("hex"))) return NextResponse.json({ ok: false }, { status: 401 });
  let data: Payload;
  try { data = JSON.parse(body); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const st = status[data.triggerEvent ?? ""];
  const p = data.payload, who = p?.attendees?.[0];
  if (!st || !p?.uid || !who?.email) return NextResponse.json({ ok: true, note: "ignored" });
  const start = p.startTime ? new Date(p.startTime) : null;
  await captureBooking({ id: p.uid, email: who.email.trim().toLowerCase(), name: who.name || null, type: p.title ?? p.type ?? null, startsAt: start && !Number.isNaN(start.getTime()) ? start : null, status: st, raw: data });
  return NextResponse.json({ ok: true });
}
