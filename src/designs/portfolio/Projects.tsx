import Proj from "./Proj";
import Proj2 from "./Proj2";
import Proj3 from "./Proj3";
import Proj4 from "./Proj4";

export default function Projects() {
  return (
    <section id="projects" className="sec ">
      <div className="sh reveal">
        <span className="lab">
          Selected Work
        </span>
        <h2>
          {"Things I've built "}
          <em>
            and shipped.
          </em>
        </h2>
        <p className="intro">
          Production systems, research projects, and open-source tools, each solving a concrete problem.
        </p>
      </div>
      <Proj />
      <Proj2 />
      <Proj3 />
      <Proj4 />
      <div className="wip-h reveal">
        <span className="dot" style={{ background: "#0E0E0E" }} />
        Currently building
      </div>
      <div className="wips reveal">
        <div className="wip">
          <h3>
            CreditIQ
            <span>
              WIP
            </span>
          </h3>
          <p className="t">
            Multi-Agent Loan Underwriting · Fintech / GenAI
          </p>
          <p>
            A multi-agent system that automates loan underwriting: document extraction, policy-grounded eligibility checks, risk scoring, and citation-backed decisions with a human approval step.
          </p>
          <div className="chips">
            <span>
              LangGraph
            </span>
            <span>
              RAG
            </span>
            <span>
              MCP
            </span>
            <span>
              FastAPI
            </span>
            <span>
              Next.js
            </span>
          </div>
        </div>
        <div className="wip">
          <h3>
            MediFlow Analytics
            <span>
              WIP
            </span>
          </h3>
          <p className="t">
            Healthcare Claims ETL Pipeline · Data Engineering
          </p>
          <p>
            An automated, tested pipeline turning messy healthcare claims into analytics-ready warehouse tables for denial-rate, cost, and reimbursement analysis.
          </p>
          <div className="chips">
            <span>
              Airflow
            </span>
            <span>
              dbt
            </span>
            <span>
              Snowflake
            </span>
            <span>
              Spark
            </span>
            <span>
              Power BI
            </span>
          </div>
        </div>
        <div className="wip">
          <h3>
            RetailGuard
            <span>
              WIP
            </span>
          </h3>
          <p className="t">
            E-commerce Fraud Scoring · ML / MLOps
          </p>
          <p>
            A real-time, explainable fraud-scoring model for checkout transactions, deployed with full experiment tracking and CI/CD.
          </p>
          <div className="chips">
            <span>
              XGBoost
            </span>
            <span>
              MLflow
            </span>
            <span>
              SHAP
            </span>
            <span>
              FastAPI
            </span>
            <span>
              Docker
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
