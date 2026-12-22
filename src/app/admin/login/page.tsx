import type { Metadata } from "next";
import { signinReady } from "@/server/signin";
import "../admin.css";

export const metadata: Metadata = { title: "Sign in | omjade admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const errors: Record<string, string> = {
  wrong: "That didn't match. Check the password and use a fresh code from your phone.",
  wait: "Too many tries. Please wait 15 minutes.",
  down: "The database couldn't be reached. Please try again in a minute.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="adm adm-login">
      <main className="adm-login-box">
        <span className="adm-logo" style={{ color: "#0E0E0E" }}>omjade<i>.</i> admin</span>
        <h1 style={{ fontSize: 28 }}>Sign in</h1>
        {signinReady() ? (
          <form className="adm-login-form" action="/api/auth/login" method="post">
            {error && <p role="alert">{errors[error] ?? errors.wrong}</p>}
            <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={200} /></label>
            <label>6-digit code from your phone<input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required /></label>
            <button className="adm-btn" type="submit">Sign in</button>
          </form>
        ) : (
          <p className="adm-muted">Sign-in is closed until a password is set. On your computer, run <b>npm run admin:setup</b> in the project folder.</p>
        )}
      </main>
    </div>
  );
}
