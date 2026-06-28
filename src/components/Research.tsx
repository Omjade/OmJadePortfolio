"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";
import { FileIcon, ArrowUpRightIcon } from "./Icons";

const papers = [
  {
    title: "SmartBiz AI: No-Code Conversational AI for Data and Business Intelligence with Automated Analytics",
    year: "2025",
    role: "Lead Author",
    link: "https://drive.google.com/file/d/1fk62nlppeIQSatAc_g_KoQcOLLUsLGb8/view?usp=sharing",
  },
  {
    title: "Automatic Hand Brake System",
    venue: "2nd International Conference on Recent Trends in Engineering Science, Technology and Management (IC-RTETM-23)",
    year: "2023",
    role: "Lead Author",
    link: "https://ijsred.com/special-issues/ic-rtetm-23/IC-RTETM-58.pdf",
  },
];

const communities = [
  "Indian Society for Technical Education (ISTE), Student Member",
  "Elite Club India, Student Member",
];

export default function Research() {
  return (
    <Section
      id="research"
      label="Research & Community"
      heading="Published work and affiliations."
      gradient
      aside={
        <div>
          <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-text-tertiary mb-3 font-medium">
            Memberships
          </p>
          <div className="space-y-2.5">
            {communities.map((c) => (
              <div key={c} className="flex items-start gap-2.5">
                <span className="mt-1.5 block w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
                <span className="font-mono text-[11px] text-text-secondary leading-relaxed">{c}</span>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {papers.map((paper, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div className="card-hover group border border-border rounded-xl bg-bg-card p-5 sm:p-6 hover:border-border-hover">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-wider uppercase text-accent bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20 font-medium">
                      <FileIcon width={11} height={11} /> {paper.role}
                    </span>
                    <span className="font-mono text-[11px] text-text-tertiary bg-bg-secondary px-2 py-0.5 rounded">
                      {paper.year}
                    </span>
                  </div>
                  <h3 className="font-mono text-[0.95rem] text-text-primary leading-snug group-hover:text-accent transition-colors duration-300">
                    {paper.title}
                  </h3>
                  {paper.venue && (
                    <p className="font-mono text-[11px] text-text-tertiary mt-2 leading-relaxed">
                      {paper.venue}
                    </p>
                  )}
                </div>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-1.5 shrink-0 font-mono text-[10px] tracking-wider uppercase text-text-secondary hover:text-accent border border-border px-3.5 py-2 rounded-[5px] hover:border-accent/40 transition-all duration-300"
                >
                  View Paper <ArrowUpRightIcon width={12} height={12} />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
