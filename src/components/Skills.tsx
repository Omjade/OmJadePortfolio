"use client";

import Section from "./Section";
import RevealOnScroll from "./RevealOnScroll";
import { BrainIcon, DatabaseIcon, CloudIcon, ChartIcon, CodeIcon } from "./Icons";

// Maps a skill label -> simpleicons.org slug. Rendered as a monochrome CSS
// mask so it inherits the current text color and works in both themes.
const iconSlug: Record<string, string> = {
  Python: "python",
  LangChain: "langchain",
  LangGraph: "langgraph",
  FastAPI: "fastapi",
  n8n: "n8n",
  "Hugging Face": "huggingface",
  TensorFlow: "tensorflow",
  "Scikit-learn": "scikitlearn",
  NLTK: "nltk",
  "Apache Spark": "apachespark",
  Airflow: "apacheairflow",
  dbt: "dbt",
  Snowflake: "snowflake",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  Docker: "docker",
  RunPod: "runpod",
  GitHub: "github",
  Pandas: "pandas",
  NumPy: "numpy",
  "Power BI": "powerbi",
  Streamlit: "streamlit",
  Excel: "microsoftexcel",
  "Full Stack AI (React JS)": "react",
};

function resolveSlug(skill: string): string | undefined {
  if (iconSlug[skill]) return iconSlug[skill];
  // partial matches for verbose labels (e.g. "SQL (Advanced)")
  if (skill.startsWith("SQL")) return "mysql";
  if (skill.startsWith("AWS")) return undefined; // brand icon removed upstream
  return undefined;
}

function SkillIcon({ slug }: { slug: string }) {
  const url = `https://cdn.simpleicons.org/${slug}`;
  return (
    <span
      aria-hidden
      className="inline-block w-3 h-3 bg-current shrink-0 opacity-80 group-hover:opacity-100 transition-opacity"
      style={{
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

const skillGroups = [
  {
    category: "AI / GenAI & ML",
    Icon: BrainIcon,
    skills: ["Python", "LangChain", "LangGraph", "RAG", "Prompt Engineering", "FastAPI", "n8n", "Hugging Face", "TensorFlow", "Scikit-learn", "XGBoost", "NLTK", "Vector DB / FAISS", "NLP", "Deep Learning", "Feature Engineering", "MLOps", "AI Evaluation"],
  },
  {
    category: "Data Engineering",
    Icon: DatabaseIcon,
    skills: ["SQL (Advanced)", "Apache Spark", "Airflow", "dbt", "Snowflake", "MySQL", "PostgreSQL", "ETL/ELT Pipelines", "Data Modeling"],
  },
  {
    category: "Cloud & DevOps",
    Icon: CloudIcon,
    skills: ["AWS (S3, EC2, Lambda, RDS, Redshift, DynamoDB)", "Docker", "RunPod", "GitHub", "CI/CD"],
  },
  {
    category: "Data Science & Analytics",
    Icon: ChartIcon,
    skills: ["Pandas", "NumPy", "Power BI", "Streamlit", "Matplotlib", "Seaborn", "Excel", "A/B Testing", "EDA"],
  },
  {
    category: "Software Engineering",
    Icon: CodeIcon,
    skills: ["DSA", "System Design", "SDLC", "REST APIs", "Microservices", "OOP", "DBMS", "Full Stack AI (React JS)"],
  },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Stack"
      heading="What I work with."
      intro="A full-stack toolkit spanning AI engineering, data, cloud, and software."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillGroups.map((group, i) => (
          <RevealOnScroll key={group.category} delay={i * 0.07} variant="scale">
            <div className={`card-hover group border border-border rounded-xl bg-bg-card p-5 sm:p-6 hover:border-border-hover h-full ${i === skillGroups.length - 1 && skillGroups.length % 2 !== 0 ? "sm:col-span-2" : ""}`}>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0 group-hover:bg-accent group-hover:text-bg-primary transition-all duration-300">
                  <group.Icon width={16} height={16} />
                </span>
                <p className="font-mono text-[11px] tracking-widest uppercase text-accent font-medium">
                  {group.category}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const slug = resolveSlug(skill);
                  return (
                    <span
                      key={skill}
                      className="group inline-flex items-center gap-1.5 font-mono text-[11px] text-text-secondary bg-bg-secondary px-3 py-1.5 rounded-md border border-border/40 hover:border-accent/40 hover:text-text-primary transition-all duration-300"
                    >
                      {slug && <SkillIcon slug={slug} />}
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
