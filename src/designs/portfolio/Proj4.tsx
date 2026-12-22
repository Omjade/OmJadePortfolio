export default function Proj4() {
  return (
    <article className="proj reveal flip">
      <div className="pv">
        <div className="mock">
          <div className="mk-top">
            <span />
            <span />
            <span />
            <b>
              MockMaster · Live interview
            </b>
          </div>
          {" "}
          <div className="mk-int">
            <small>
              Question 3 of 5 · Frontend Developer
            </small>
            <p>
              How would you optimise a React list with 10,000 rows?
            </p>
            <div className="mk-rec">
              <span className="rec" />
              Recording answer… 00:42
            </div>
            {" "}
            <div className="mk-score">
              <span>
                Feedback
              </span>
              <div className="sbar">
                <i />
              </div>
            </div>
          </div>
        </div>
        <span className="pnum">
          04
        </span>
      </div>
      {" "}
      <div className="pc">
        <div className="ph">
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
              <h3>
                MockMaster
              </h3>
              <span className="date">
                Nov 2024
              </span>
            </div>
            <p className="tag">
              AI-Powered Mock Interview Platform
            </p>
          </div>
          <div className="lks">
            <a className="lk" href="https://mock-master-ai-interview.vercel.app/" target="_blank" rel="noopener noreferrer">
              {"Live "}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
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
              Students preparing for technical interviews lacked realistic, role-specific practice environments with actionable feedback.
            </p>
          </div>
          <div>
            <span className="k">
              Solution
            </span>
            <p>
              A full-stack platform simulating real-time, role-specific mock interviews with AI-generated questions and personalized feedback tailored to each role and experience level.
            </p>
          </div>
        </div>
        {" "}
        <ul className="ach">
          <li>
            Used by 15+ students, reducing interview prep cycles by 12%
          </li>
          <li>
            Real-time AI question generation with contextual follow-ups
          </li>
        </ul>
        <div className="chips">
          <span>
            ReactJS
          </span>
          <span>
            Next.js
          </span>
          <span>
            Google Gemini API
          </span>
          <span>
            PostgreSQL
          </span>
          <span>
            Drizzle
          </span>
          <span>
            Clerk
          </span>
        </div>
      </div>
    </article>
  );
}
