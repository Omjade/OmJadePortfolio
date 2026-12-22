import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { liveNav } from "@/lib/sections";
import "./status.css";

export const metadata = { title: { absolute: "Page not found | Om Jade" }, robots: { index: false, follow: true } };

export default function NotFound() {
  const links = [{ label: "Home", href: "/" }, ...liveNav(), { label: "Portfolio", href: "/portfolio" }];
  return (
    <>
      <SiteHeader />
      <main id="main" className="status oj-wrap">
        <span className="status-mono">404 · Page not found</span>
        <h1>
          This page took a <span>wrong turn.</span>
        </h1>
        <p>The link may be old, or the page moved. These are good places to go next:</p>
        <nav className="status-links" aria-label="Popular pages">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
