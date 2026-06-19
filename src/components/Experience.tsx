"use client";

import RevealOnScroll from "./RevealOnScroll";

const experiences = [
  {
    date: "Jan 2026 — Present",
    role: "AI/ML Software Engineer Intern",
    company: "Aqeeq Technologies",
    location: "Nashik, India",
    description:
      "Researching, prototyping, and shipping production-grade Generative AI systems — LLM pipelines, agentic workflows, FastAPI microservices, and AI-powered backend integrations across real enterprise use cases. Built and deployed agentic AI workflows using LangChain, LangGraph, OpenAI, and Claude, with enterprise automation using n8n.",
  },
  {
    date: "May 2025 — Nov 2025",
    role: "Research Intern, AI & Data Analytics",
    company: "Save Ancient Studies Alliance (SASA)",
    location: "Remote, USA",
    description:
      "Designed and implemented ETL workflows using Python and SQL to extract, clean, and preprocess large unstructured historical datasets. Built Power BI dashboards to surface KPI-driven insights for globally distributed research teams.",
  },
  {
    date: "Jan 2025 — Feb 2025",
    role: "AI Intern",
    company: "All India Council for Technical Education (AICTE)",
    location: "Remote",
    description:
      "Built MediGenie, a Generative AI healthcare symptom checker using LangChain, OpenAI, Hugging Face, and Streamlit, applying RAG-based conversational AI design for real-time patient interaction.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            EXPERIENCE
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-12">
            Where I've worked.
          </h2>
        </RevealOnScroll>

        <div className="relative">
          <div className="absolute left-[7px] md:left-[100px] top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="relative flex flex-col md:flex-row gap-4 md:gap-8">
                  <div className="absolute left-[4px] md:left-[97px] top-2 w-[7px] h-[7px] rounded-full bg-text-tertiary border-2 border-bg-primary z-10" />
                  <div className="pl-6 md:pl-0 md:w-[90px] shrink-0">
                    <p className="font-mono text-xs text-text-tertiary whitespace-nowrap">
                      {exp.date}
                    </p>
                  </div>
                  <div className="pl-6 md:pl-8">
                    <h3 className="font-mono font-medium text-text-primary">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-sm text-text-tertiary mt-0.5">
                      {exp.company} · {exp.location}
                    </p>
                    <p className="text-text-secondary text-sm leading-[1.7] mt-3">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
