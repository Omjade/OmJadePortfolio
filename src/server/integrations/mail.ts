import "server-only";
import type { Delivery } from "./kit";

// Transactional email through Resend: alerts to Om, confirmations to visitors, the daily summary.
export async function sendMail(m: { to: string; subject: string; text: string; replyTo?: string }): Promise<Delivery> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "skipped", note: "RESEND_API_KEY not set" };
  const from = process.env.MAIL_FROM || "Om Jade <hello@send.omjade.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: [m.to], subject: m.subject, text: m.text, reply_to: m.replyTo }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return { status: "sent" };
}
