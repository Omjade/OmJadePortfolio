export default function Proj() {
  return (
    <article className="proj reveal">
      <div className="pv">
        <div className="mock">
          <div className="mk-top">
            <span />
            <span />
            <span />
            <b>
              SmartBiz AI · Overview
            </b>
          </div>
          {" "}
          <div className="mk-kpis">
            <div>
              <small>
                Revenue
              </small>
              <b>
                +18.4%
              </b>
            </div>
            <div>
              <small>
                Data quality
              </small>
              <b>
                98%
              </b>
            </div>
            <div>
              <small>
                Forecast
              </small>
              <b>
                Q4 ↑
              </b>
            </div>
          </div>
          {" "}
          <div className="mk-bars">
            <i style={{ height: "42%", animationDelay: "0.00s" }} />
            <i style={{ height: "58%", animationDelay: "0.08s" }} />
            <i style={{ height: "36%", animationDelay: "0.16s" }} />
            <i style={{ height: "74%", animationDelay: "0.24s" }} />
            <i style={{ height: "62%", animationDelay: "0.32s" }} />
            <i style={{ height: "88%", animationDelay: "0.40s" }} />
            <i style={{ height: "70%", animationDelay: "0.48s" }} />
          </div>
          <div className="mk-ask">
            Ask: "Which product sold best last month?"
          </div>
        </div>
        <span className="pnum">
          01
        </span>
      </div>
      {" "}
      <div className="pc">
        <div className="ph">
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
              <h3>
                SmartBiz AI
              </h3>
              <span className="date">
                Oct 2025
              </span>
            </div>
            <p className="tag">
              No-Code Automated Data & BI Analytics Platform
            </p>
          </div>
          <div className="lks">
            <a className="lk" href="https://github.com/Omjade/SmartBizAI" target="_blank" rel="noopener noreferrer">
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
              SMEs lack technical teams to build dashboards, run data quality checks, or extract predictive insights, relying on manual spreadsheets and delayed reporting.
            </p>
          </div>
          <div>
            <span className="k">
              Solution
            </span>
            <p>
              A full-stack BI platform with automated data quality checks, ETL preprocessing, interactive dashboards, ML-driven predictive insights, and conversational AI for natural language and voice queries.
            </p>
          </div>
        </div>
        {" "}
        <ul className="ach">
          <li>
            Adopted by 6+ businesses, reducing reporting time by 30%
          </li>
          <li>
            Published as a research paper (Lead Author, 2025)
          </li>
          <li>
            Designed the full relational database schema from scratch
          </li>
        </ul>
        <div className="chips">
          <span>
            Python
          </span>
          <span>
            React
          </span>
          <span>
            TypeScript
          </span>
          <span>
            PostgreSQL
          </span>
          <span>
            Supabase
          </span>
          <span>
            OpenAI
          </span>
          <span>
            Google Gemini
          </span>
          <span>
            Recharts
          </span>
        </div>
      </div>
    </article>
  );
}
