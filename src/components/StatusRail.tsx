"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "HERO" },
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "WORK" },
  { id: "experience", label: "EXP" },
  { id: "skills", label: "STACK" },
  { id: "writing", label: "NOTES" },
  { id: "contact", label: "CONTACT" },
];

export default function StatusRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-20 flex-col items-center justify-center gap-6 z-40 border-r border-border">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className="group flex items-center gap-2"
          aria-label={`Go to ${label}`}
        >
          <span
            className={`block w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              active === id
                ? "bg-accent scale-125 shadow-[0_0_6px_var(--accent)]"
                : "bg-text-tertiary group-hover:bg-text-secondary"
            }`}
          />
          <span
            className={`font-mono text-[10px] tracking-[0.1em] transition-colors duration-300 ${
              active === id
                ? "text-accent"
                : "text-text-tertiary group-hover:text-text-secondary"
            }`}
          >
            {label}
          </span>
        </a>
      ))}
    </aside>
  );
}
