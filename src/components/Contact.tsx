"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";
import {
  MailIcon,
  LinkedInIcon,
  ArrowUpRightIcon,
} from "./Icons";

const links = [
  { label: "omjade2854@gmail.com", href: "mailto:omjade2854@gmail.com", sub: "Email", Icon: MailIcon },
  { label: "linkedin.com/in/om-jade", href: "https://www.linkedin.com/in/om-jade/", sub: "LinkedIn", Icon: LinkedInIcon },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      heading="Let's talk."
      intro="Open to full-time roles in Generative AI Engineering, Agentic AI, Machine Learning, and Data Science. Based in Nashik, India, remote ready."
    >
      <RevealOnScroll delay={0.1}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {links.map(({ label, href, sub, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="card-hover group flex items-center gap-4 p-4 sm:p-5 rounded-xl border border-border bg-bg-card hover:border-border-hover"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-bg-secondary border border-border/60 text-accent shrink-0 group-hover:bg-accent group-hover:text-bg-primary transition-all duration-300">
                <Icon width={17} height={17} />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="font-mono text-[10px] text-text-tertiary uppercase tracking-wider">
                  {sub}
                </span>
                <span className="font-mono text-sm text-text-secondary group-hover:text-accent transition-colors duration-300 truncate">
                  {label}
                </span>
              </span>
              <ArrowUpRightIcon className="ml-auto text-text-tertiary group-hover:text-accent transition-colors duration-300 shrink-0" />
            </a>
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
}
