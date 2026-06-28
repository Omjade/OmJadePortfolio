"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";
import Typewriter from "./Typewriter";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  MapPinIcon,
} from "./Icons";

const domains = [
  "Generative AI",
  "Agentic AI",
  "Machine Learning",
  "Data Science & Analytics",
  "Data Engineering",
];

const socials = [
  { label: "GitHub", href: "https://github.com/Omjade", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/om-jade/", Icon: LinkedInIcon },
  { label: "Email", href: "mailto:omjade2854@gmail.com", Icon: MailIcon },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* decorative vertical guides */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-0 left-[20%] w-px h-full bg-gradient-to-b from-transparent via-border/40 to-transparent" />
        <div className="absolute top-0 right-[28%] w-px h-full bg-gradient-to-b from-transparent via-border/25 to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-28 sm:py-32 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] items-center gap-12 lg:gap-20">
          <div className="min-w-0">
            <RevealOnScroll>
              <div className="flex items-center gap-3 mb-8">
                <span className="block w-10 h-px bg-accent" />
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent font-medium">
                  Generative AI Engineer
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <h1 className="font-mono font-semibold text-[2rem] sm:text-[2.75rem] md:text-[3.75rem] lg:text-[4.5rem] leading-[1.1] text-text-primary mb-6">
                <Typewriter
                  speed={90}
                  startDelay={400}
                  segments={[
                    { text: "I build AI & Data systems " },
                    { text: "that ship.", className: "text-accent" },
                  ]}
                />
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <p className="text-text-secondary text-[0.95rem] sm:text-base md:text-[1.1rem] leading-[1.8] max-w-xl mb-6">
                Production-grade Generative AI &amp; LLM applications, agentic
                workflows, and intelligent automation systems, from rapid
                prototyping to full deployment.
              </p>
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-text-tertiary mb-3">
                Strong foundation in
              </p>
              <div className="flex flex-wrap gap-2 mb-9">
                {domains.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-wider text-text-secondary border border-border px-2.5 py-1 rounded-[4px] hover:border-accent/40 hover:text-text-primary transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.3}>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] tracking-wide bg-accent text-bg-primary px-5 sm:px-6 py-3 rounded-[6px] hover:bg-accent-dim transition-all duration-300 hover:shadow-[0_0_30px_rgba(224,138,74,0.25)]"
                >
                  <DownloadIcon />
                  View Resume
                </a>
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="btn-outline inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] tracking-wide border border-border text-text-secondary px-4 sm:px-5 py-3 rounded-[6px] hover:border-accent/40 hover:text-text-primary transition-all duration-300"
                  >
                    <Icon />
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.4}>
              <div className="flex items-center gap-2 mt-10 text-text-tertiary">
                <MapPinIcon className="text-accent" />
                <span className="font-mono text-[11px] tracking-wide">
                  Nashik, India
                </span>
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.25} variant="scale">
            <div className={`relative mx-auto lg:mx-0 w-52 sm:w-64 md:w-72 lg:w-[320px] ${!prefersReducedMotion ? "animate-float" : ""}`}>
              {/* glowing gradient ring */}
              <div className="absolute -inset-[3px] rounded-[20px] bg-gradient-to-br from-accent/70 via-accent/10 to-blue-500/40 opacity-70 blur-[2px]" />
              <div className="absolute -inset-5 rounded-[26px] bg-accent/10 blur-3xl" />

              <div className="relative p-1.5 rounded-[18px] bg-bg-card/80 backdrop-blur-sm border border-border-bright">
                <div className="relative aspect-[5/6] rounded-[14px] overflow-hidden group">
                  <Image
                    src="/om-jade.jpg"
                    alt="Om Jade, Generative AI Engineer"
                    fill
                    priority
                    sizes="(max-width: 640px) 208px, (max-width: 1024px) 288px, 320px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[14px]" />
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] animate-shimmer" />

                  {/* name plate */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-text-primary/90 tracking-wide backdrop-blur-md bg-bg-primary/40 px-2.5 py-1 rounded-md border border-white/10">
                      Om Jade
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] text-text-primary/80 backdrop-blur-md bg-bg-primary/40 px-2 py-1 rounded-md border border-white/10">
                      <span className="block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
                      open to work
                    </span>
                  </div>
                </div>
              </div>

              {/* corner frame accents */}
              <div className="absolute -top-3 -left-3 w-9 h-9 border-t-2 border-l-2 border-accent/50 rounded-tl-xl" />
              <div className="absolute -bottom-3 -right-3 w-9 h-9 border-b-2 border-r-2 border-accent/50 rounded-br-xl" />
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* scroll cue */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-tertiary">
            Scroll
          </span>
          <span className="block w-px h-8 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      )}
    </section>
  );
}
