import Pgrid from "./Pgrid";

export default function Wrap() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          Latest
        </span>
        <h2>
          {"Fresh "}
          <span className="hl">
            this week.
          </span>
        </h2>
        <p>
          New guides and tutorials every week, and the AI brief every morning.
        </p>
      </div>
      {" "}
      <Pgrid />
    </div>
  );
}
