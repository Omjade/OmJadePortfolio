"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";
import {
  LinkedInIcon,
  YouTubeIcon,
  InstagramIcon,
  FacebookIcon,
  XIcon,
  ArrowUpRightIcon,
} from "./Icons";

const platforms = [
  { label: "LinkedIn", Icon: LinkedInIcon, href: "https://www.linkedin.com/in/om-jade/" },
  { label: "YouTube", Icon: YouTubeIcon, href: "https://www.youtube.com/@OmJade2854" },
  { label: "Instagram", Icon: InstagramIcon, href: "https://www.instagram.com/omjade_2854" },
  { label: "X / Twitter", Icon: XIcon, href: "https://x.com/omjade2854" },
  { label: "Facebook", Icon: FacebookIcon, href: "https://www.facebook.com/people/Om-Jade/61584897874495/" },
];

const stats = [
  { value: "2K+", label: "LinkedIn connections" },
  { value: "10K+", label: "Monthly views across platforms" },
];

export default function Writing() {
  return (
    <Section
      id="writing"
      label="Content"
      heading="Building in public, teaching what I learn."
      intro="Educational and trending tech content on AI, Generative AI, and emerging technologies, breaking down complex systems into practical insights."
    >
      <RevealOnScroll>
        <div className="flex flex-wrap gap-3 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="card-hover border border-border rounded-xl bg-bg-card px-5 py-4 hover:border-border-hover"
            >
              <span className="font-mono font-semibold text-2xl text-accent">{s.value}</span>
              <span className="font-mono text-[11px] text-text-secondary ml-2.5">{s.label}</span>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-text-tertiary mb-4 font-medium">
          Find me on
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {platforms.map(({ label, Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline card-hover group flex items-center justify-between gap-3 font-mono text-[13px] border border-border text-text-secondary px-4 py-3.5 rounded-xl hover:border-accent/40 hover:text-text-primary transition-all duration-300"
            >
              <span className="inline-flex items-center gap-3">
                <span className="text-accent">
                  <Icon width={18} height={18} />
                </span>
                {label}
              </span>
              <ArrowUpRightIcon className="text-text-tertiary group-hover:text-accent transition-colors duration-300" />
            </a>
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
}
