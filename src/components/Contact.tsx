"use client";

import RevealOnScroll from "./RevealOnScroll";

const links = [
  { label: "omjade2854@gmail.com", href: "mailto:omjade2854@gmail.com" },
  { label: "github.com/Omjade", href: "https://github.com/Omjade" },
  { label: "linkedin.com/in/om-jade", href: "https://linkedin.com/in/om-jade" },
  { label: "@omjade2854", href: "https://x.com/omjade2854" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            CONTACT
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-6">
            Let's talk.
          </h2>
          <p className="text-text-secondary text-base leading-[1.7] mb-10 max-w-xl">
            Open to full-time roles in Generative AI Engineering, Agentic AI,
            Machine Learning, and Data Science. Based in Nashik, India —
            remote-ready.
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="font-mono text-lg text-text-secondary hover:text-accent transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>
        </RevealOnScroll>
      </div>

      <footer className="mt-24 border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-6 lg:pl-28">
          <p className="font-mono text-xs text-text-tertiary">
            Om Vinayak Jade — Built with care. 2026
          </p>
        </div>
      </footer>
    </section>
  );
}
