import Bt from "./Bt";

export default function Wrap4() {
  return (
    <div className="wrap">
      <div className="desk-h">
        <div>
          <span className="mono">
            Desk
          </span>
          <h2>
            Big Tech tracker
          </h2>
          <p>
            The latest move from each company, one line each, linked to the full story.
          </p>
        </div>
        <a href="#" className="t-go">
          {"All Big Tech news "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      {" "}
      <Bt />
    </div>
  );
}
