"use client";

import Link from "next/link";

// Phone menu links. Closes the menu when one is chosen.
export default function LabsMenu({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Jade AI Labs menu">
      {items.map((i) => (
        <Link key={i.href} href={i.href} onClick={() => document.getElementById("lk-menu")?.hidePopover?.()}>{i.label}</Link>
      ))}
    </nav>
  );
}
