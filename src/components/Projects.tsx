"use client";

import RevealOnScroll from "./RevealOnScroll";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "SmartBiz AI",
    tagline: "No-code automated data and BI analytics platform",
    description:
      "Built a full-stack AI-native analytics platform for SMEs featuring automated ETL preprocessing pipelines, ML-driven predictive insights, and conversational AI for natural language and voice queries. Adopted by 6+ businesses, reducing reporting time by 30%. Research paper published 2025.",
    tech: ["Python", "React", "TypeScript", "PostgreSQL", "Supabase", "OpenAI", "Google Gemini"],
    github: "https://github.com/Omjade/SmartBizAI",
  },
  {
    title: "Examify — AI Document Pipeline",
    tagline: "Production OCR and document processing system",
    description:
      "Built and optimized a production-grade document processing pipeline used daily by thousands of active students. Improved OCR accuracy by 41% through model optimization and advanced preprocessing. Built an automated evaluation harness to catch accuracy regressions before they reach production.",
    tech: ["Python", "FastAPI", "Docker", "AWS", "Hugging Face", "CI/CD"],
  },
  {
    title: "CortexRAG",
    tagline: "Contextual reasoning RAG chatbot",
    description:
      "Built a Retrieval-Augmented Generation chatbot delivering accurate, context-aware responses using vector databases and LangGraph orchestration. Designed the full RAG pipeline: document ingestion, chunking, vector embedding, retrieval, and LLM response generation.",
    tech: ["Python", "LangChain", "LangGraph", "FAISS", "Streamlit", "OpenAI"],
    github: "https://github.com/Omjade/RAG-AI-Reasoning-Chatbot",
  },
  {
    title: "IPL Performance Analytics",
    tagline: "End-to-end data engineering and analytics pipeline",
    description:
      "Designed an end-to-end pipeline analyzing 5,000+ IPL match records using Apache Spark on Databricks. Delivered insights through Power BI dashboards and ML models, reducing manual reporting time by 10%.",
    tech: ["Python", "MySQL", "Apache Spark", "Databricks", "AWS S3", "Power BI"],
    github: "https://github.com/Omjade/IPL-Performance-Data-Analytics",
  },
  {
    title: "MockMaster",
    tagline: "AI-powered mock interview platform",
    description:
      "Built a full-stack platform simulating real-time, role-specific mock interviews with AI-generated questions and personalized feedback. Used by 15+ students, reducing interview preparation cycles by 12%.",
    tech: ["ReactJS", "Next.js", "Google Gemini API", "PostgreSQL", "Clerk"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            SELECTED WORK
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-12">
            Things I've built and shipped.
          </h2>
        </RevealOnScroll>

        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
