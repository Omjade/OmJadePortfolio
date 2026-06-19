"use client";

import RevealOnScroll from "./RevealOnScroll";

export default function Writing() {
  return (
    <section id="writing" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            WRITING
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-6">
            Notes on AI, occasionally.
          </h2>
          <p className="text-text-secondary text-base leading-[1.7] mb-6">
            I write about practical AI development on LinkedIn, reaching 10K+
            monthly views.
          </p>
          <a
            href="https://linkedin.com/in/om-jade"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm border border-border text-text-secondary px-5 py-2.5 rounded-[5px] hover:border-border-bright hover:text-text-primary transition-colors inline-block"
          >
            Read on LinkedIn
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
