import "server-only";
import type { Delivery } from "./kit";
import { brands, textHtml, viewHtml, type MailView } from "./mail-template";

// Transactional email through Resend: alerts to Om, confirmations to visitors, the daily summary.
export async function sendMail(m: { to: string; subject: string; text: string; view?: MailView; replyTo?: string }): Promise<Delivery> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "skipped", note: "RESEND_API_KEY not set" };
  const from = process.env.MAIL_FROM || `${brands[m.view?.brand ?? "om"].name} <hello@omjade.com>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: [m.to], subject: m.subject.replace(/\s+/g, " ").slice(0, 150), text: m.text, html: m.view ? viewHtml(m.view) : textHtml(m.subject, m.text), reply_to: m.replyTo }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return { status: "sent" };
}
