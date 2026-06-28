"use client";

import { ReactNode } from "react";
import RevealOnScroll from "./RevealOnScroll";

interface SectionProps {
  id: string;
  label: string;
  heading: string;
  intro?: string;
  aside?: ReactNode;
  children: ReactNode;
  gradient?: boolean;
}

export default function Section({
  id,
  label,
  heading,
  intro,
  aside,
  children,
  gradient = false,
}: SectionProps) {
  return (
    <section id={id} className="relative py-20 sm:py-28 md:py-32">
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-secondary/40 to-transparent pointer-events-none" />
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-16">
          {/* Sticky editorial header column */}
          <div className="lg:sticky lg:top-28 h-fit">
            <RevealOnScroll variant="slideRight">
              <div className="flex items-center gap-3 mb-4">
                <span className="relative block w-10 h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-2 overflow-hidden">
                  <span className="absolute inset-0 animate-shimmer" />
                </span>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent/60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent font-medium">
                  {label}
                </p>
              </div>
              <h2 className="font-mono font-medium text-[1.5rem] sm:text-[1.75rem] md:text-[2rem] leading-tight bg-gradient-to-br from-text-primary via-text-primary to-text-secondary bg-clip-text text-transparent">
                {heading}
              </h2>
              {intro && (
                <p className="text-text-secondary text-[0.9rem] leading-[1.8] mt-5">
                  {intro}
                </p>
              )}
              {aside && <div className="mt-6">{aside}</div>}
            </RevealOnScroll>
          </div>

          {/* Content column */}
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
