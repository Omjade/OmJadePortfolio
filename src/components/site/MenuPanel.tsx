"use client";

import Link from "next/link";

type Item = { label: string; href: string };

// Links inside the mobile menu popover. Closes the menu when a link is chosen,
// because client-side navigation keeps the same header on screen.
export default function MenuPanel({ items, cta }: { items: Item[]; cta: Item }) {
  const close = () => document.getElementById("oj-menu")?.hidePopover?.();
  return (
    <>
      <nav aria-label="Main">
        {items.map((it) => (
          <Link key={it.href} href={it.href} onClick={close}>
            {it.label}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
      <Link href={cta.href} className="oj-btn" onClick={close}>
        {cta.label} <span className="ar" aria-hidden="true">→</span>
      </Link>
    </>
  );
}
