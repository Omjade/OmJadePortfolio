"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";

const experiences = [
  {
    date: "Jan 2026 - Present",
    role: "AI/ML Software Engineer Intern",
    company: "Aqeeq Technologies",
    location: "Nashik, India",
    highlights: [
      "Built and shipped production-grade AI document processing pipelines, improving OCR accuracy by 41% through model optimization and advanced preprocessing",
      "Deployed open-source image generation models from Hugging Face on serverless GPU infrastructure (RunPod), reducing operational costs by 63%",
      "Engineered conversational AI voice calling pipelines, integrating ASR, TTS, speech processing, and LLM orchestration with native audio models",
      "Designed and deployed agentic AI workflows using LangChain, LangGraph, OpenAI, and Claude across n8n and custom-built platforms",
      "Built FastAPI microservices and AI-powered backend integrations serving real enterprise use cases with thousands of daily active users",
    ],
    current: true,
  },
  {
    date: "May 2025 - Nov 2025",
    role: "Research Intern, AI & Data Analytics",
    company: "Save Ancient Studies Alliance (SASA)",
    location: "Remote, USA",
    highlights: [
      "Designed and implemented ETL workflows using Python and SQL to extract, clean, and preprocess large unstructured historical datasets",
      "Built Power BI dashboards to surface KPI-driven insights for globally distributed research teams",
    ],
    current: false,
  },
  {
    date: "Jan 2025 - Feb 2025",
    role: "AI Intern",
    company: "All India Council for Technical Education (AICTE)",
    location: "Remote",
    highlights: [
      "Built MediGenie, a Generative AI healthcare symptom checker using LangChain, OpenAI, Hugging Face, and Streamlit",
      "Applied RAG-based conversational AI design for real-time patient interaction",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      heading="Where I've worked."
      intro="Building and shipping AI systems across enterprise, research, and government internships."
    >
      <div className="relative pl-6 sm:pl-8">
        {/* timeline line */}
        <div className="absolute left-0 sm:left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-border to-transparent" />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <RevealOnScroll key={i} delay={i * 0.08}>
              <div className="relative">
                {/* dot */}
                <div className={`absolute -left-6 sm:-left-8 top-6 w-2.5 h-2.5 rounded-full border-2 border-bg-primary ${exp.current ? "bg-accent shadow-[0_0_10px_rgba(224,138,74,0.5)]" : "bg-text-tertiary"}`} />

                <div className="card-hover group border border-border rounded-xl bg-bg-card p-5 sm:p-6 hover:border-border-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-mono font-medium text-text-primary text-[0.95rem] group-hover:text-accent transition-colors duration-300">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="font-mono text-[9px] tracking-wider uppercase text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[12px] text-text-tertiary">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-text-tertiary bg-bg-secondary px-2.5 py-1 rounded shrink-0">
                      {exp.date}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-[0.85rem]">
                        <span className="mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-accent/50" />
                        <span className="text-text-secondary leading-[1.7]">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </Section>
  );
}
