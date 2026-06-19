"use client";

import RevealOnScroll from "./RevealOnScroll";

const stats = [
  { value: "9.39 / 10", label: "CGPA" },
  { value: "41%", label: "OCR accuracy improvement shipped to production" },
  { value: "63%", label: "Operational cost reduction via serverless deployment" },
  { value: "2", label: "Research papers published" },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            ABOUT
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-8">
            From mechanical systems to intelligent ones.
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="space-y-5 text-text-secondary text-base leading-[1.7] max-w-2xl">
            <p>
              I'm Om Jade, a final-year B.Tech student in Artificial
              Intelligence and Data Science at K.K. Wagh Institute of
              Engineering Education and Research, Nashik, graduating July 2026
              with a CGPA of 9.39 out of 10.
            </p>
            <p>
              I started in Mechanical Engineering, completing a Diploma with
              First Class Distinction, before discovering that the engineering
              problems I found most interesting weren't mechanical at all — they
              were intelligent. That pivot led me into AI and data science, and I
              haven't looked back.
            </p>
            <p>
              I'm currently interning as an AI/ML Software Engineer at Aqeeq
              Technologies, where I build production-grade Generative AI
              systems: LLM pipelines, agentic workflows, FastAPI microservices,
              and AI-powered backend integrations used by real businesses and
              thousands of active users daily.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-border">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono font-semibold text-2xl text-text-primary">
                  {stat.value}
                </p>
                <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary mt-1 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
