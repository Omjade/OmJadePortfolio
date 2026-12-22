export default function Proj2() {
  return (
    <article className="proj reveal flip">
      <div className="pv">
        <div className="mock">
          <div className="mk-top">
            <span />
            <span />
            <span />
            <b>
              CortexRAG
            </b>
          </div>
          {" "}
          <div className="mk-chat">
            <p className="q">
              What does clause 4.2 say about refunds?
            </p>
            <p className="a">
              {"Refunds are allowed within 30 days if unused. "}
              <em>
                source: policy.pdf · p.4
              </em>
            </p>
            <p className="q">
              And for digital items?
            </p>
            <p className="a typing">
              <i />
              <i />
              <i />
            </p>
          </div>
        </div>
        <span className="pnum">
          02
        </span>
      </div>
      {" "}
      <div className="pc">
        <div className="ph">
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
              <h3>
                CortexRAG
              </h3>
            </div>
            <p className="tag">
              Contextual Reasoning RAG Chatbot
            </p>
          </div>
          <div className="lks">
            <a className="lk" href="https://github.com/Omjade/RAG-AI-Reasoning-Chatbot" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              {" Code"}
            </a>
          </div>
        </div>
        {" "}
        <div className="ps">
          <div>
            <span className="k">
              Problem
            </span>
            <p>
              Standard LLMs hallucinate on domain-specific queries and lack grounding in proprietary or niche knowledge bases.
            </p>
          </div>
          <div>
            <span className="k">
              Solution
            </span>
            <p>
              A Retrieval-Augmented Generation chatbot using vector databases and LangGraph orchestration, with a full pipeline: ingestion, chunking, embedding, retrieval, and response generation.
            </p>
          </div>
        </div>
        {" "}
        <ul className="ach">
          <li>
            Engineered the full RAG pipeline end to end
          </li>
          <li>
            High retrieval accuracy with FAISS vector indexing
          </li>
        </ul>
        <div className="chips">
          <span>
            Python
          </span>
          <span>
            LangChain
          </span>
          <span>
            LangGraph
          </span>
          <span>
            FAISS
          </span>
          <span>
            Streamlit
          </span>
          <span>
            OpenAI
          </span>
        </div>
      </div>
    </article>
  );
}
