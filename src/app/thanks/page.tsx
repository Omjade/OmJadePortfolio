import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import FollowLine from "@/components/FollowLine";
import { pageMeta } from "@/lib/seo";
import "./thanks.css";

export const metadata = pageMeta({ title: "Thanks | Om Jade", description: "Your form was received.", path: "/thanks", noindex: true });

const errors: Record<string, string> = {
  "403": "We couldn't confirm the form came from this site. Please go back, refresh the page and try again.",
  "413": "That message is too long. Please shorten it and try again.",
  "422": "Something in the form needs another look. Please check your email address and message.",
  "429": "Too many tries from your connection. Please wait a few minutes.",
};

// Landing page for forms sent without JavaScript.
export default async function Thanks({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const error = sp.error && (errors[sp.error] ?? "That didn't come through. Please go back and try again in a minute.");
  const isContact = sp.form === "contact";
  return (
    <>
      <SiteHeader />
      <main id="main" className="thanks oj-wrap">
        <span className="thanks-mono">{error ? "Not sent yet" : "Received"}</span>
        <h1>{error ? "Almost there." : isContact ? "Thanks, your message is in." : "You're in."}</h1>
        <p>{error ? error : isContact ? "I read every message myself and reply within two working days." : "Check your inbox. If nothing arrives in a few minutes, look in your spam or promotions folder."}</p>
        <div className="thanks-actions">
          {error ? (
            <Link href="/" className="oj-btn">Go back and try again <span className="ar" aria-hidden="true">→</span></Link>
          ) : (
            <Link href="/" className="oj-btn">Back to the homepage <span className="ar" aria-hidden="true">→</span></Link>
          )}
        </div>
        {!error && <FollowLine text="While you are here, follow me for short AI videos" />}
      </main>
      <SiteFooter />
    </>
  );
}
