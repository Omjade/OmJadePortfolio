"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";

const facts = [
  { k: "Focus", v: "Generative & Agentic AI" },
  { k: "Now", v: "AI/ML Engineer @ Aqeeq" },
  { k: "Based", v: "Nashik, India" },
  { k: "Grad", v: "B.Tech AI & DS, 2026" },
];

export default function About() {
  return (
    <Section
      id="about"
      label="About"
      heading="From mechanical systems to intelligent ones."
      gradient
      aside={
        <div className="border border-border rounded-xl bg-bg-card/60 backdrop-blur-sm p-5 divide-y divide-border/50">
          {facts.map((f) => (
            <div key={f.k} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                {f.k}
              </span>
              <span className="font-mono text-[11px] text-text-primary text-right">
                {f.v}
              </span>
            </div>
          ))}
        </div>
      }
    >
      <RevealOnScroll delay={0.1}>
        <div className="space-y-5 text-text-secondary text-[0.95rem] sm:text-base leading-[1.9] max-w-2xl">
          <p>
            I&apos;m Om Jade, a B.Tech graduate in Artificial Intelligence and
            Data Science from K.K. Wagh Institute of Engineering Education and
            Research, Nashik, graduated June 2026 with a CGPA of 9.36 out of 10.
          </p>
          <p>
            I started in Mechanical Engineering, completing a Diploma with First
            Class Distinction, before discovering that the engineering problems I
            found most interesting weren&apos;t mechanical at all; they were
            intelligent. That pivot led me into AI and data science, and I
            haven&apos;t looked back.
          </p>
          <p>
            I&apos;m currently interning as an AI/ML Software Engineer at Aqeeq
            Technologies, where I build production-grade Generative AI systems:
            LLM pipelines, agentic workflows, FastAPI microservices, and
            AI-powered backend integrations used by real businesses and
            thousands of active users daily.
          </p>
        </div>
      </RevealOnScroll>
    </Section>
  );
}
