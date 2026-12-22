import AppFeed from "./AppFeed";

export default function App2() {
  return (
    <div className="app2">
      <div className="a2-nav">
        <span className="mono">
          Channels
        </span>
        <span className="on">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
          </svg>
          Start Here
        </span>
        <span className="">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2" />
            <path d="M7 9h7M7 13h7M7 16h4" />
          </svg>
          Daily AI News
        </span>
        <span className="">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
          </svg>
          New Tools
        </span>
        <span className="">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="8" r="3.5" />
            <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3 2.8 3 6" />
          </svg>
          Help
        </span>
        <span className="">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 7l3-3 3 3-3 3M17 4v8M4 20l7-7M9 8l7 7" />
          </svg>
          Builds
        </span>
        <span className="">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M10 14h4v3h-4zM8 20h8" />
          </svg>
          Wins
        </span>
        <div className="a2-me">
          <span className="app-me">
            YOU
          </span>
          <div>
            <b>
              Level 2
            </b>
            <div className="lvl-bar">
              <i />
            </div>
          </div>
        </div>
      </div>
      {" "}
      <AppFeed />
      {" "}
      <div className="app-side">
        {" "}
        <div className="live">
          <span className="live-dot" />
          <small>
            New in the library
          </small>
          <b>
            Lead follow-up agent
          </b>
          <span className="live-m">
            n8n + Claude · ready to import
          </span>
        </div>
        {" "}
        <div className="trk">
          <small>
            Your track
          </small>
          <b>
            Automation and Agents
          </b>
          <div className="trk-bar">
            <i />
          </div>
          <span>
            4 of 9 lessons
          </span>
        </div>
        {" "}
        <div className="trk">
          <small>
            This month
          </small>
          <b>
            7-day challenge
          </b>
          <div className="dots">
            <i className="d" />
            <i className="d" />
            <i className="d" />
            <i className="d" />
            <i />
            <i />
            <i />
          </div>
        </div>
        {" "}
      </div>
    </div>
  );
}
