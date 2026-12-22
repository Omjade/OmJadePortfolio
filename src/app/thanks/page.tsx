import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { pageMeta } from "@/lib/seo";
import "./thanks.css";

export const metadata = pageMeta({ title: "Thanks | Om Jade", description: "Your form was received.", path: "/thanks", noindex: true });

// Landing page for forms sent without JavaScript.
export default async function Thanks({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const error = sp.error;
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
      </main>
      <SiteFooter />
    </>
  );
}
