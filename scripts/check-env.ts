// Stops a live (production) Vercel build when a required key is missing (plan section 4).
// Preview and local builds only warn.
const required = [
  "NEXT_PUBLIC_SITE_URL", "DATABASE_URL", "SESSION_SECRET", "ADMIN_EMAIL",
  "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "KIT_API_KEY", "KIT_TAGS", "KIT_WEBHOOK_SECRET",
  "RESEND_API_KEY", "MAIL_FROM", "TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "CRON_SECRET",
];
const missing = required.filter((k) => !process.env[k]);
const live = process.env.VERCEL_ENV === "production";
if (missing.length) {
  const msg = `check-env: missing ${missing.join(", ")}`;
  if (live) {
    console.error(msg);
    process.exit(1);
  }
  console.warn(`${msg} (allowed outside production)`);
} else {
  console.log("check-env: all required keys are set");
}
if (live && (process.env.SESSION_SECRET?.length ?? 0) < 32) {
  console.error("check-env: SESSION_SECRET must be at least 32 characters");
  process.exit(1);
}
