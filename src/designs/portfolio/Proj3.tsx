export default function Proj3() {
  return (
    <article className="proj reveal">
      <div className="pv">
        <div className="mock">
          <div className="mk-top">
            <span />
            <span />
            <span />
            <b>
              IPL pipeline · run
            </b>
          </div>
          <div className="mk-pipe">
            <div className="node" style={{ animationDelay: "0.0s" }}>
              <small>
                01
              </small>
              Raw CSV
            </div>
            <div className="wire">
              <i style={{ animationDelay: "0.0s" }} />
            </div>
            <div className="node" style={{ animationDelay: "0.5s" }}>
              <small>
                02
              </small>
              Spark
            </div>
            <div className="wire">
              <i style={{ animationDelay: "0.5s" }} />
            </div>
            <div className="node" style={{ animationDelay: "1.0s" }}>
              <small>
                03
              </small>
              Databricks
            </div>
            <div className="wire">
              <i style={{ animationDelay: "1.0s" }} />
            </div>
            <div className="node" style={{ animationDelay: "1.5s" }}>
              <small>
                04
              </small>
              Power BI
            </div>
          </div>
          <div className="mk-rows">
            <span>
              5,000+ match records
            </span>
            <span className="ok">
              ● processed
            </span>
          </div>
        </div>
        <span className="pnum">
          03
        </span>
      </div>
      {" "}
      <div className="pc">
        <div className="ph">
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
              <h3>
                IPL Performance Analytics
              </h3>
              <span className="date">
                May 2025
              </span>
            </div>
            <p className="tag">
              End-to-End Data Engineering & Analytics Pipeline
            </p>
          </div>
          <div className="lks">
            <a className="lk" href="https://github.com/Omjade/IPL-Performance-Data-Analytics" target="_blank" rel="noopener noreferrer">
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
              Cricket performance analysis relied on fragmented datasets and manual reporting, making it slow to surface insights across 5,000+ match records.
            </p>
          </div>
          <div>
            <span className="k">
              Solution
            </span>
            <p>
              An end-to-end pipeline using Apache Spark on Databricks, delivering insights via Power BI dashboards and ML models for player and match performance.
            </p>
          </div>
        </div>
        {" "}
        <ul className="ach">
          <li>
            Processed and analyzed 5,000+ IPL match records
          </li>
          <li>
            Reduced manual reporting time by 10%
          </li>
          <li>
            Built interactive Power BI dashboards for stakeholders
          </li>
        </ul>
        <div className="chips">
          <span>
            Python
          </span>
          <span>
            MySQL
          </span>
          <span>
            Apache Spark
          </span>
          <span>
            Databricks
          </span>
          <span>
            AWS S3
          </span>
          <span>
            Scikit-learn
          </span>
          <span>
            Power BI
          </span>
          <span>
            Pandas
          </span>
          <span>
            NumPy
          </span>
        </div>
      </div>
    </article>
  );
}
