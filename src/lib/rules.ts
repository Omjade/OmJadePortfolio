// Form rules shared by the browser (light checks, no libraries) and the server (zod schemas in forms.ts).
export const LIMITS = { email: 254, name: 100, message: 5000, messageMin: 10, org: 200, link: 500 } as const;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MSG = {
  email: "Please enter a valid email address.",
  name: "Please tell me your name.",
  message: `A few more words, please (${LIMITS.messageMin} characters or more).`,
} as const;

export const lists = ["weekly", "daily-brief", "course-7-days", "store-drops", "links"] as const;
export type List = (typeof lists)[number];
export const contactTopics = ["brand", "ai-project", "speaking", "collab", "help", "other"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export type FormResult = { ok: true; message: string } | { ok: false; message: string; field?: string };

// Browser-side checks. The server checks everything again with the full schemas.
export function checkEmail(v: string): string | null {
  const e = v.trim();
  return e.length > 0 && e.length <= LIMITS.email && EMAIL_RE.test(e) ? null : MSG.email;
}
export function checkContact(d: { name: string; email: string; message: string }): { field: string; message: string } | null {
  if (!d.name.trim() || d.name.length > LIMITS.name) return { field: "name", message: MSG.name };
  const e = checkEmail(d.email);
  if (e) return { field: "email", message: e };
  if (d.message.trim().length < LIMITS.messageMin || d.message.length > LIMITS.message) return { field: "message", message: MSG.message };
  return null;
}
