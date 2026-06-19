"use client";

import RevealOnScroll from "./RevealOnScroll";

const skillGroups = [
  {
    category: "AI / GenAI & ML",
    skills: [
      "Python", "LangChain", "LangGraph", "RAG", "Prompt Engineering",
      "FastAPI", "n8n", "Hugging Face", "TensorFlow", "Scikit-learn",
      "XGBoost", "NLP", "Deep Learning", "MLOps",
    ],
  },
  {
    category: "Data Engineering",
    skills: [
      "SQL", "Apache Spark", "Airflow", "dbt", "Snowflake",
      "PostgreSQL", "MySQL", "ETL/ELT Pipelines",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "Docker", "RunPod", "GitHub", "CI/CD"],
  },
  {
    category: "Analytics & Visualization",
    skills: ["Pandas", "NumPy", "Power BI", "Streamlit", "EDA", "A/B Testing"],
  },
  {
    category: "Software Engineering",
    skills: ["DSA", "System Design", "REST APIs", "Microservices", "React", "TypeScript"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:pl-28">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
            STACK
          </p>
          <h2 className="font-mono font-medium text-[2rem] text-text-primary mb-12">
            What I work with.
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <RevealOnScroll key={group.category} delay={i * 0.08}>
              <div className="border border-border rounded-[6px] bg-bg-secondary p-6">
                <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-4">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[12px] text-text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
