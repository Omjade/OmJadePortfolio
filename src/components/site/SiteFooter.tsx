import Link from "next/link";
import { isLive, type SectionKey } from "@/lib/sections";
import { site } from "@/lib/site";
import AskAi from "@/components/ask/AskAi";
import BrandIcon, { type Brand } from "@/components/BrandIcon";
import Year from "@/components/Year";
import "./site.css";

type L = { label: string; href: string; section?: SectionKey };

const columns: { title: string; links: L[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "AI News", href: "/news", section: "news" },
      { label: "Blog", href: "/blog", section: "blog" },
      { label: "Free AI starter kit", href: "/starter-kit" },
      { label: "Free guides", href: "/free", section: "free" },
      { label: "The Weekly", href: "/#newsletter" },
    ],
  },
  {
    title: "Go further",
    links: [
      { label: "Modern AI Society", href: "/community", section: "community" },
      { label: "Store", href: "/store", section: "store" },
      { label: "Jade AI Labs", href: "/labs", section: "labs" },
    ],
  },
  {
    title: "Om Jade",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
      { label: "Brand partnerships", href: "/contact?topic=brand" },
    ],
  },
];

const social: { label: string; href: string; brand: Brand }[] = [
  { label: "Instagram", href: site.social.instagram, brand: "instagram" },
  { label: "YouTube", href: site.social.youtube, brand: "youtube" },
  { label: "LinkedIn", href: site.social.linkedin, brand: "linkedin" },
  { label: "X", href: site.social.x, brand: "x" },
  { label: "Facebook", href: site.social.facebook, brand: "facebook" },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refunds" },
  { label: "Affiliate disclosure", href: "/disclosure" },
];

export default function SiteFooter() {
  return (
    <footer className="oj-footer">
      <div className="oj-wrap">
        <div className="oj-foot-cols">
          <div className="oj-foot-brand">
            <Link href="/" className="oj-logo" aria-label="omjade, Om Jade home">
              omjade<i>.</i>
            </Link>
            <p>Agentic AI Engineer and AI creator. Real AI, built and explained.</p>
            <div className="oj-social">
              {social.map((s) => (
                <a key={s.label} href={s.href} className="oj-sq" aria-label={s.label} target="_blank" rel="noopener noreferrer me">
                  <BrandIcon name={s.brand} />
                </a>
              ))}
            </div>
          </div>
          {columns.map((c) => {
            const links = c.links.filter((l) => isLive(l.section));
            if (!links.length) return null;
            return (
              <div className="oj-fl" key={c.title}>
                <span className="mono">{c.title}</span>
                {links.map((l) => (
                  <Link key={l.label} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
        <AskAi footer />
        <p className="oj-wordmark" aria-hidden="true">
          omjade<span>.</span>
        </p>
        <div className="oj-foot-bottom">
          <span>© <Year /> Om Jade. Made for curious people everywhere.</span>
          <nav aria-label="Legal">
            {legal.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
