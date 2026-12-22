import type { Metadata } from "next";
import { devLoginAllowed } from "@/lib/session";
import "../admin.css";

export const metadata: Metadata = { title: "Sign in | omjade admin", robots: { index: false, follow: false } };

const errors: Record<string, string> = {
  "not-allowed": "That Google account is not allowed here.",
  state: "The sign-in expired. Please try again.",
  token: "Google didn't confirm the sign-in. Please try again.",
  "google-unreachable": "Google couldn't be reached. Please try again.",
  "google-not-configured": "Google sign-in is not set up yet (GOOGLE_CLIENT_ID is missing).",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="adm adm-login">
      <main className="adm-login-box">
        <span className="adm-logo" style={{ color: "#0E0E0E" }}>omjade<i>.</i> admin</span>
        <h1 style={{ fontSize: 28 }}>Sign in</h1>
        <p className="adm-muted">Only Om&apos;s Google account can open this dashboard.</p>
        {error && <p role="alert" style={{ color: "#B42318", fontWeight: 600, margin: 0 }}>{errors[error] ?? "Sign-in failed."}</p>}
        <a className="adm-btn" href="/api/auth/google" style={{ justifyContent: "center", minHeight: 48 }}>Continue with Google</a>
        {devLoginAllowed() && (
          <form action="/api/auth/dev" method="post">
            <button className="adm-btn light" style={{ width: "100%", justifyContent: "center" }}>Local sign-in (development only)</button>
          </form>
        )}
      </main>
    </div>
  );
}
