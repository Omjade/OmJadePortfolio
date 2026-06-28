"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";

const education = [
  {
    date: "Aug 2023 - Jun 2026",
    institution: "K.K. Wagh Institute of Engineering Education and Research, Nashik",
    board: "Affiliated to Savitribai Phule Pune University (SPPU)",
    degree: "B.Tech, Artificial Intelligence & Data Science",
    result: "CGPA 9.36 / 10",
    current: false,
  },
  {
    date: "Jul 2020 - Jul 2023",
    institution: "Guru Gobind Singh Polytechnic, Nashik",
    board: "MSBTE Board",
    degree: "Diploma, Mechanical Engineering",
    result: "89.49%",
    current: false,
  },
];

export default function Education() {
  return (
    <Section
      id="education"
      label="Education"
      heading="Where I've studied."
      gradient
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {education.map((edu, i) => (
          <RevealOnScroll key={i} delay={i * 0.1} variant="scale">
            <div className="card-hover group relative border border-border rounded-xl bg-bg-card p-5 sm:p-6 hover:border-border-hover h-full overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-700" />

              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="font-mono text-[11px] text-text-tertiary bg-bg-secondary px-2.5 py-1 rounded">
                  {edu.date}
                </span>
                {edu.current && (
                  <span className="font-mono text-[9px] tracking-wider uppercase text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                    Current
                  </span>
                )}
              </div>

              <h3 className="font-mono font-medium text-[0.95rem] text-text-primary leading-snug group-hover:text-accent transition-colors duration-300">
                {edu.degree}
              </h3>
              <p className="font-mono text-[12px] text-text-tertiary mt-2 leading-relaxed">
                {edu.institution}
              </p>
              <p className="font-mono text-[11px] text-text-tertiary/70 mt-1.5">
                {edu.board}
              </p>

              <div className="mt-5 pt-4 border-t border-border/40">
                <span className="font-mono font-semibold text-xl text-accent">
                  {edu.result}
                </span>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
