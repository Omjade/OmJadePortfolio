import Pgrid from "./Pgrid";

export default function Wrap() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          Keep reading
        </span>
        <h2>
          Related posts
        </h2>
        <p>
          More from the AI agents hub.
        </p>
      </div>
      <Pgrid />
    </div>
  );
}
