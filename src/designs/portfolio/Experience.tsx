export default function Experience() {
  return (
    <section id="experience" className="sec ">
      <div className="sh reveal">
        <span className="lab">
          Experience
        </span>
        <h2>
          {"Where I've "}
          <em>
            worked.
          </em>
        </h2>
        <p className="intro">
          Building and shipping AI systems across enterprise, research, and government internships.
        </p>
      </div>
      <div className="tl2 reveal">
        <div className="job2 cur2">
          <div className="j-side">
            <span className="mono">
              AT
            </span>
            <span className="when">
              Jan 2026 - Present
            </span>
          </div>
          <div className="j-card">
            <h3>
              {"AI/ML Software Engineer Intern "}
              <span className="cur">
                <span className="dot" />
                Current
              </span>
            </h3>
            <p className="co">
              Aqeeq Technologies · Nashik, India
            </p>
            <ul>
              <li>
                Built and shipped production-grade AI document processing pipelines, improving OCR accuracy by 41% through model optimization and advanced preprocessing
              </li>
              <li>
                Deployed open-source image generation models from Hugging Face on serverless GPU infrastructure (RunPod), reducing operational costs by 63%
              </li>
              <li>
                Engineered conversational AI voice calling pipelines, integrating ASR, TTS, speech processing, and LLM orchestration with native audio models
              </li>
              <li>
                Designed and deployed agentic AI workflows using LangChain, LangGraph, OpenAI, and Claude across n8n and custom-built platforms
              </li>
              <li>
                Built FastAPI microservices and AI-powered backend integrations serving real enterprise use cases with thousands of daily active users
              </li>
            </ul>
          </div>
        </div>
        <div className="job2">
          <div className="j-side">
            <span className="mono">
              SASA
            </span>
            <span className="when">
              May 2025 - Nov 2025
            </span>
          </div>
          <div className="j-card">
            <h3>
              Research Intern, AI & Data Analytics
            </h3>
            <p className="co">
              Save Ancient Studies Alliance (SASA) · Remote, USA
            </p>
            <ul>
              <li>
                Designed and implemented ETL workflows using Python and SQL to extract, clean, and preprocess large unstructured historical datasets
              </li>
              <li>
                Built Power BI dashboards to surface KPI-driven insights for globally distributed research teams
              </li>
            </ul>
          </div>
        </div>
        <div className="job2">
          <div className="j-side">
            <span className="mono">
              AICTE
            </span>
            <span className="when">
              Jan 2025 - Feb 2025
            </span>
          </div>
          <div className="j-card">
            <h3>
              AI Intern
            </h3>
            <p className="co">
              All India Council for Technical Education (AICTE) · Remote
            </p>
            <ul>
              <li>
                Built MediGenie, a Generative AI healthcare symptom checker using LangChain, OpenAI, Hugging Face, and Streamlit
              </li>
              <li>
                Applied RAG-based conversational AI design for real-time patient interaction
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
