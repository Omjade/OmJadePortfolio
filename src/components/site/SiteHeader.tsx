import Link from "next/link";
import { liveNav } from "@/lib/sections";
import MenuPanel from "./MenuPanel";
import "./site.css";

type Props = {
  current?: string;
  cta?: { label: string; href: string };
};

export const defaultCta = { label: "Get the weekly email", href: "/#newsletter" };

// Shared header for omjade.com pages. Desktop shows the menu; phones and tablets open a full-screen menu.
export default function SiteHeader({ current, cta = defaultCta }: Props) {
  const items = liveNav();
  return (
    <header className="oj-header">
      <div className="oj-wrap">
        <Link href="/" className="oj-logo" aria-label="omjade, Om Jade home">
          omjade<i>.</i>
        </Link>
        <nav className="oj-nav" aria-label="Main">
          {items.map((it) => (
            <Link key={it.href} href={it.href} prefetch={false} aria-current={current === it.href ? "page" : undefined}>
              {it.label}
            </Link>
          ))}
        </nav>
        <Link href={cta.href} className="oj-btn oj-cta">
          {cta.label} <span className="ar" aria-hidden="true">→</span>
        </Link>
        <button type="button" className="oj-menu-btn" popoverTarget="oj-menu" aria-label="Open menu">
          Menu
          <span aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
      <div id="oj-menu" className="oj-menu" popover="auto">
        <div className="oj-menu-top">
          <Link href="/" className="oj-logo" aria-label="omjade, Om Jade home">
            omjade<i>.</i>
          </Link>
          <button type="button" className="oj-menu-close" popoverTarget="oj-menu" popoverTargetAction="hide">
            Close
          </button>
        </div>
        <MenuPanel items={items} cta={cta} />
      </div>
    </header>
  );
}
