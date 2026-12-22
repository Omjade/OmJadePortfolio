import SubscribeForm from "@/components/forms/SubscribeForm";
export default function Wrap() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          Start here
        </span>
        <h2>
          {"AI in 7 days. "}
          <span className="hl">
            Free.
          </span>
        </h2>
        <p>
          One short lesson a day by email. By day 7 you have used three AI tools, built one automation and made a plan for the month.
        </p>
      </div>
      {" "}
      <div className="c7">
        {" "}
        <div className="c7-path">
          <div className="c7-d">
            <span className="c7-n">
              Day 1
            </span>
            <b>
              What AI is, in plain words
            </b>
          </div>
          <div className="c7-d">
            <span className="c7-n">
              Day 2
            </span>
            <b>
              Prompting that actually works
            </b>
          </div>
          <div className="c7-d">
            <span className="c7-n">
              Day 3
            </span>
            <b>
              ChatGPT, Claude and Gemini side by side
            </b>
          </div>
          <div className="c7-d">
            <span className="c7-n">
              Day 4
            </span>
            <b>
              AI for your work
            </b>
          </div>
          <div className="c7-d hi">
            <span className="c7-n">
              Day 5
            </span>
            <b>
              Your first automation
            </b>
          </div>
          <div className="c7-d hi">
            <span className="c7-n">
              Day 6
            </span>
            <b>
              Build a simple AI agent
            </b>
          </div>
          <div className="c7-d">
            <span className="c7-n">
              Day 7
            </span>
            <b>
              Your 30-day AI plan
            </b>
          </div>
        </div>
        {" "}
        <div className="c7-card">
          <span className="fi lime">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <h3>
            Get day 1 in your inbox
          </h3>
          <p>
            Free. One email a day for a week, then the daily AI brief. Leave any time.
          </p>
          {" "}
          <SubscribeForm list="course-7-days" source="free-course" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="brief-form">
              <label htmlFor="course-email" className="sr-only">Email address</label>
              <input id="course-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
              <button type="submit" className="btn dark">
                Start free <span className="ar" aria-hidden="true">→</span>
              </button>
            </div>
          </SubscribeForm>
          {" "}
          <div className="c7-cert">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="9" r="5" />
              <path d="m9 13-2 8 5-3 5 3-2-8" />
            </svg>
            <span>
              Finish all 7 days to unlock the AI Foundations track inside Modern AI Society
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
