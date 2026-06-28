"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg-primary/80 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pl-24 h-14 sm:h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-mono font-semibold text-text-primary text-sm tracking-wide group"
        >
          <span className="text-accent">{">"}</span>{" "}
          <span className="group-hover:text-accent transition-colors duration-300">
            om.jade
          </span>
          <span className="text-accent animate-pulse-slow">_</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline font-mono text-[11px] tracking-wider uppercase text-text-secondary hover:text-text-primary px-3 py-2 transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary font-mono text-[11px] tracking-wider uppercase bg-accent text-bg-primary px-4 py-2 rounded-[5px] hover:bg-accent-dim transition-all duration-300 ml-3 hover:shadow-[0_0_24px_var(--accent-glow)]"
          >
            Resume
          </a>
          <ThemeToggle className="ml-2" />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-text-primary p-2 hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bg-secondary/98 backdrop-blur-xl border-b border-border px-4 sm:px-6 pb-6 flex flex-col gap-1"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-sm text-text-secondary hover:text-accent py-3 border-b border-border/30 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm bg-accent text-bg-primary px-4 py-2.5 rounded-[5px] w-fit mt-3"
          >
            Resume
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
