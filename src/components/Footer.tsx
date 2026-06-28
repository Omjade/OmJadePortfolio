"use client";

import {
  GitHubIcon,
  LinkedInIcon,
  YouTubeIcon,
  InstagramIcon,
  FacebookIcon,
  XIcon,
  MailIcon,
} from "./Icons";

const socials = [
  { label: "GitHub", href: "https://github.com/Omjade", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/om-jade/", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://www.youtube.com/@OmJade2854", Icon: YouTubeIcon },
  { label: "Instagram", href: "https://www.instagram.com/omjade_2854", Icon: InstagramIcon },
  { label: "X", href: "https://x.com/omjade2854", Icon: XIcon },
  { label: "Facebook", href: "https://www.facebook.com/people/Om-Jade/61584897874495/", Icon: FacebookIcon },
  { label: "Email", href: "mailto:omjade2854@gmail.com", Icon: MailIcon },
];

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Beyond", href: "#beyond" },
  { label: "Research", href: "#research" },
  { label: "Content", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-bg-secondary/40 backdrop-blur-sm lg:pl-[72px]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr_1.4fr] gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="font-mono font-semibold text-text-primary text-sm tracking-wide inline-block mb-4">
              <span className="text-accent">{">"}</span> om.jade<span className="text-accent animate-pulse-slow">_</span>
            </a>
            <p className="text-text-secondary text-[0.85rem] leading-[1.8] max-w-[260px]">
              Generative AI Engineer building production-grade systems that ship.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-text-tertiary mb-4 font-medium">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-underline font-mono text-[12px] text-text-secondary hover:text-text-primary transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-text-tertiary mb-4 font-medium">
              Connect
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-bg-card text-text-secondary hover:text-bg-primary hover:bg-accent hover:border-accent transition-all duration-300"
                >
                  <Icon width={16} height={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/40 flex justify-center">
          <p className="text-glow font-mono text-base sm:text-lg tracking-[0.2em] font-medium">
            Built with care
          </p>
        </div>
      </div>
    </footer>
  );
}
