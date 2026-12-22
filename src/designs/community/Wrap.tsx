import Browser from "./Browser";

export default function Wrap() {
  return (
    <div className="wrap stage reveal">
      <div className="glow" aria-hidden="true" />
      <Browser />
      {" "}
      <div className="fl-card fc1">
        <span className="fi">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="9" r="5" />
            <path d="m9 13-2 8 5-3 5 3-2-8" />
          </svg>
        </span>
        <div>
          <small>
            Certificate
          </small>
          <b>
            AI Foundations
          </b>
          <span>
            Share on LinkedIn
          </span>
        </div>
      </div>
      {" "}
      <div className="fl-card fc2">
        <span className="fi lime">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
          </svg>
        </span>
        <div>
          <small>
            Today
          </small>
          <b>
            Your first quick win
          </b>
          <span>
            Lesson 1 · Start Here
          </span>
        </div>
      </div>
      {" "}
    </div>
  );
}
