"use client";

import Section from "./Section";
import ProjectCard from "./ProjectCard";
import RevealOnScroll from "./RevealOnScroll";

const ongoing = [
  {
    title: "CreditIQ",
    tagline: "Multi-Agent Loan Underwriting · Fintech / GenAI",
    summary:
      "A multi-agent system that automates loan underwriting: document extraction, policy-grounded eligibility checks, risk scoring, and citation-backed decisions with a human approval step.",
    tech: ["LangGraph", "RAG", "MCP", "FastAPI", "Next.js"],
  },
  {
    title: "MediFlow Analytics",
    tagline: "Healthcare Claims ETL Pipeline · Data Engineering",
    summary:
      "An automated, tested pipeline turning messy healthcare claims into analytics-ready warehouse tables for denial-rate, cost, and reimbursement analysis.",
    tech: ["Airflow", "dbt", "Snowflake", "Spark", "Power BI"],
  },
  {
    title: "RetailGuard",
    tagline: "E-commerce Fraud Scoring · ML / MLOps",
    summary:
      "A real-time, explainable fraud-scoring model for checkout transactions, deployed with full experiment tracking and CI/CD.",
    tech: ["XGBoost", "MLflow", "SHAP", "FastAPI", "Docker"],
  },
];

const projects = [
  {
    title: "SmartBiz AI",
    tagline: "No-Code Automated Data & BI Analytics Platform",
    problem:
      "SMEs lack technical teams to build dashboards, run data quality checks, or extract predictive insights, relying on manual spreadsheets and delayed reporting.",
    solution:
      "A full-stack BI platform with automated data quality checks, ETL preprocessing, interactive dashboards, ML-driven predictive insights, and conversational AI for natural language and voice queries.",
    achievements: [
      "Adopted by 6+ businesses, reducing reporting time by 30%",
      "Published as a research paper (Lead Author, 2025)",
      "Designed the full relational database schema from scratch",
    ],
    tech: ["Python", "React", "TypeScript", "PostgreSQL", "Supabase", "OpenAI", "Google Gemini", "Recharts"],
    github: "https://github.com/Omjade/SmartBizAI",
    date: "Oct 2025",
    gradient: "linear-gradient(135deg, #c25a1f 0%, #e08a4a 60%, #1d6fa5 130%)",
    kind: "dashboard" as const,
  },
  {
    title: "CortexRAG",
    tagline: "Contextual Reasoning RAG Chatbot",
    problem:
      "Standard LLMs hallucinate on domain-specific queries and lack grounding in proprietary or niche knowledge bases.",
    solution:
      "A Retrieval-Augmented Generation chatbot using vector databases and LangGraph orchestration, with a full pipeline: ingestion, chunking, embedding, retrieval, and response generation.",
    achievements: [
      "Engineered the full RAG pipeline end to end",
      "High retrieval accuracy with FAISS vector indexing",
    ],
    tech: ["Python", "LangChain", "LangGraph", "FAISS", "Streamlit", "OpenAI"],
    github: "https://github.com/Omjade/RAG-AI-Reasoning-Chatbot",
    gradient: "linear-gradient(135deg, #1f9c74 0%, #4fd9a9 60%, #1d6fa5 130%)",
    kind: "chat" as const,
  },
  {
    title: "IPL Performance Analytics",
    tagline: "End-to-End Data Engineering & Analytics Pipeline",
    problem:
      "Cricket performance analysis relied on fragmented datasets and manual reporting, making it slow to surface insights across 5,000+ match records.",
    solution:
      "An end-to-end pipeline using Apache Spark on Databricks, delivering insights via Power BI dashboards and ML models for player and match performance.",
    achievements: [
      "Processed and analyzed 5,000+ IPL match records",
      "Reduced manual reporting time by 10%",
      "Built interactive Power BI dashboards for stakeholders",
    ],
    tech: ["Python", "MySQL", "Apache Spark", "Databricks", "AWS S3", "Scikit-learn", "Power BI", "Pandas", "NumPy"],
    github: "https://github.com/Omjade/IPL-Performance-Data-Analytics",
    date: "May 2025",
    gradient: "linear-gradient(135deg, #6b3fa0 0%, #a06ad9 60%, #c25a1f 130%)",
    kind: "pipeline" as const,
  },
  {
    title: "MockMaster",
    tagline: "AI-Powered Mock Interview Platform",
    problem:
      "Students preparing for technical interviews lacked realistic, role-specific practice environments with actionable feedback.",
    solution:
      "A full-stack platform simulating real-time, role-specific mock interviews with AI-generated questions and personalized feedback tailored to each role and experience level.",
    achievements: [
      "Used by 15+ students, reducing interview prep cycles by 12%",
      "Real-time AI question generation with contextual follow-ups",
    ],
    tech: ["ReactJS", "Next.js", "Google Gemini API", "PostgreSQL", "Drizzle", "Clerk"],
    live: "https://mock-master-ai-interview.vercel.app/",
    date: "Nov 2024",
    gradient: "linear-gradient(135deg, #1d6fa5 0%, #3fa9d9 60%, #4fd9a9 130%)",
    kind: "interview" as const,
  },
];

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Selected Work"
      heading="Things I've built and shipped."
      intro="Production systems, research projects, and open-source tools, each solving a concrete problem."
    >
      <div className="space-y-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} index={i} {...project} />
        ))}
      </div>

      {/* Currently building */}
      <div className="mt-14">
        <RevealOnScroll>
          <div className="flex items-center gap-3 mb-5">
            <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-text-secondary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent/60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Currently building
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ongoing.map((p, i) => (
            <RevealOnScroll key={p.title} delay={i * 0.08} variant="scale">
              <div className="card-hover group relative border border-dashed border-border-bright rounded-xl bg-bg-card/60 p-5 h-full overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-mono font-medium text-[0.95rem] text-text-primary group-hover:text-accent transition-colors duration-300">
                    {p.title}
                  </h3>
                  <span className="font-mono text-[8px] tracking-wider uppercase text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                    WIP
                  </span>
                </div>
                <p className="font-mono text-[10px] text-text-tertiary mb-3">{p.tagline}</p>
                <p className="text-text-secondary text-[0.82rem] leading-[1.65] mb-4">
                  {p.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="font-mono text-[9px] text-text-tertiary bg-bg-primary/80 px-2 py-0.5 rounded border border-border/40">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </Section>
  );
}
