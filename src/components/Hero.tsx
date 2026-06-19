"use client";

import RevealOnScroll from "./RevealOnScroll";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--text-tertiary) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 py-32 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-6">
            GENERATIVE AI ENGINEER
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h1 className="font-mono font-semibold text-[2.25rem] md:text-[4.5rem] leading-[1.1] text-text-primary mb-6">
            I build AI systems that ship.
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <p className="text-text-secondary text-base md:text-lg leading-[1.7] max-w-2xl mb-10">
            Production-grade LLM applications, agentic workflows, and
            intelligent automation systems — from rapid prototyping to full
            deployment. Currently building at Aqeeq Technologies.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm bg-accent text-bg-primary px-5 py-2.5 rounded-[5px] hover:bg-accent-dim transition-colors"
            >
              View Resume
            </a>
            {[
              { label: "GitHub", href: "https://github.com/Omjade" },
              {
                label: "LinkedIn",
                href: "https://linkedin.com/in/om-jade",
              },
              { label: "Email", href: "mailto:omjade2854@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="font-mono text-sm border border-border text-text-secondary px-5 py-2.5 rounded-[5px] hover:border-border-bright hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
