"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { id: "hero", label: "INIT" },
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "WORK" },
  { id: "experience", label: "EXP" },
  { id: "education", label: "EDU" },
  { id: "skills", label: "STACK" },
  { id: "beyond", label: "MORE" },
  { id: "research", label: "PAPER" },
  { id: "writing", label: "LOG" },
  { id: "contact", label: "LINK" },
];

export default function StatusRail() {
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeIndex = sections.findIndex((s) => s.id === active);

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[72px] flex-col items-center z-40 border-r border-border bg-bg-primary/60 backdrop-blur-sm">
      <div className="absolute top-0 left-0 w-[2px] h-full bg-border/50">
        <motion.div
          className="w-full bg-accent/50"
          animate={{ height: `${progress * 100}%` }}
          transition={{ duration: 0.15, ease: "linear" }}
        />
      </div>

      <div className="mt-6 mb-auto">
        <span className="font-mono text-accent font-semibold text-[11px]">OJ</span>
      </div>

      <nav className="flex flex-col items-center gap-0.5 my-auto">
        {sections.map(({ id, label }, i) => {
          const isActive = active === id;
          const isPast = i < activeIndex;

          return (
            <a
              key={id}
              href={`#${id}`}
              className="group relative flex flex-col items-center py-2 px-2 w-full"
              aria-label={`Go to ${label}`}
            >
              <div className="relative flex items-center justify-center w-full">
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="rail-bg"
                      className="absolute inset-0 bg-accent/8 rounded-md border border-accent/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </AnimatePresence>

                <div className="relative flex items-center gap-1.5 z-10 px-1.5 py-0.5">
                  <div className="relative">
                    <span
                      className={`block w-[5px] h-[5px] rounded-full transition-all duration-500 ${
                        isActive ? "bg-accent" : isPast ? "bg-accent/30" : "bg-text-tertiary/30 group-hover:bg-text-tertiary/60"
                      }`}
                    />
                    {isActive && (
                      <span className="absolute inset-0 w-[5px] h-[5px] rounded-full bg-accent animate-pulse-slow" />
                    )}
                  </div>
                  <span
                    className={`font-mono text-[9px] tracking-[0.12em] font-medium transition-all duration-400 ${
                      isActive ? "text-accent" : isPast ? "text-text-tertiary" : "text-text-tertiary/40 group-hover:text-text-tertiary/70"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              </div>

              {i < sections.length - 1 && (
                <div className={`w-px h-2 mt-0.5 transition-colors duration-500 ${isPast ? "bg-accent/15" : "bg-border/50"}`} />
              )}
            </a>
          );
        })}
      </nav>

      <div className="mb-6">
        <span className="font-mono text-[8px] text-text-tertiary/30 tracking-widest [writing-mode:vertical-lr] rotate-180">
          2026
        </span>
      </div>
    </aside>
  );
}
