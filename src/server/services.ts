import "server-only";

// Which outside services have their keys. Only yes or no ever reaches the page, never a value.
const has = (...keys: string[]) => keys.every((k) => !!process.env[k] && process.env[k] !== "{}");
export const services = () => [
  { name: "Database (Neon)", ok: has("DATABASE_URL"), need: true, does: "Keeps every signup, message, sale and visit" },
  { name: "Google sign-in", ok: has("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"), need: true, does: "Lets only you open this dashboard" },
  { name: "Session secret", ok: (process.env.SESSION_SECRET?.length ?? 0) >= 32, need: true, does: "Signs your sign-in so it can't be faked" },
  { name: "Email list (Kit)", ok: has("KIT_API_KEY", "KIT_TAGS", "KIT_WEBHOOK_SECRET"), need: true, does: "Sends the weekly email and keeps unsubscribes in step" },
  { name: "Notifications (Resend)", ok: has("RESEND_API_KEY", "MAIL_FROM"), need: true, does: "Emails you new messages and sends confirmations" },
  { name: "Spam check (Turnstile)", ok: has("TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY"), need: true, does: "Stops bots filling in the forms" },
  { name: "Scheduled jobs", ok: has("CRON_SECRET"), need: true, does: "Retries emails and sends your daily summary" },
  { name: "Gumroad sales", ok: has("GUMROAD_WEBHOOK_SECRET"), need: false, does: "Adds each sale here" },
  { name: "Audit booking (Cal.com)", ok: has("NEXT_PUBLIC_CALCOM_URL", "CALCOM_WEBHOOK_SECRET"), need: false, does: "Lets people pick a time. The request form works without it" },
  { name: "Plausible", ok: has("NEXT_PUBLIC_PLAUSIBLE_DOMAIN"), need: false, does: "Extra statistics. This dashboard counts visits without it" },
];
