import { z } from "zod";
import { contactTopics, EMAIL_RE, LIMITS, lists, MSG, type List } from "./rules";

// Server-side schemas, built from the same rules the browser uses (rules.ts).
export { contactTopics, lists };
export type { List, ContactTopic, FormResult } from "./rules";

const email = z.string().trim().toLowerCase().max(LIMITS.email).regex(EMAIL_RE, MSG.email);
const meta = {
  source: z.string().trim().max(80).regex(/^[a-z0-9-]+$/).default("unknown"), // form tag, e.g. home-hero
  page: z.string().trim().max(300).regex(/^\//).default("/").catch("/"),
  // hidden field: people never fill it, bots usually do
  fax: z.string().max(0, "spam").optional().or(z.literal("")),
  turnstile: z.string().max(4096).optional(),
  utm: z.record(z.string().max(40), z.string().max(200)).refine((u) => Object.keys(u).length <= 8).optional().catch(undefined),
};

export const subscribeSchema = z.object({
  email,
  name: z.string().trim().max(100).optional(),
  list: z.enum(lists).default("weekly"),
  ...meta,
});
export type SubscribeInput = z.infer<typeof subscribeSchema>;

const detail = z.string().trim().max(120).optional();
export const contactSchema = z.object({
  name: z.string().trim().min(1, MSG.name).max(LIMITS.name),
  email,
  topic: z.enum(contactTopics).default("other"),
  message: z.string().trim().min(LIMITS.messageMin, MSG.message).max(LIMITS.message),
  org: z.string().trim().max(LIMITS.org).optional(),
  link: z.string().trim().max(LIMITS.link).optional(),
  d_phone: detail, d_country: detail, d_industry: detail, d_service: detail, d_budget: detail, d_timeline: detail,
  ...meta,
});
export type ContactInput = z.infer<typeof contactSchema>;

export const consentText: Record<List | "contact", string> = {
  weekly: "Free AI starter kit and The Om Jade Weekly email. Unsubscribe in one click.",
  "daily-brief": "The free daily AI brief by email. Unsubscribe in one click.",
  "course-7-days": "AI in 7 Days: one lesson a day for seven days, then the weekly email. Unsubscribe in one click.",
  "store-drops": "An email when new products are released. Unsubscribe in one click.",
  links: "Free resources and the weekly email. Unsubscribe in one click.",
  contact: "Om Jade replies to this message by email. Your message is stored only to answer it.",
};

export function firstError(err: z.ZodError): { message: string; field?: string } {
  const i = err.issues[0];
  return { message: i?.message || "Please check the form.", field: i?.path?.[0]?.toString() };
}
