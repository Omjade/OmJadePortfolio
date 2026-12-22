import Gg from "./Gg";

export default function Wrap2() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          What's inside
        </span>
        <h2>
          {"Everything you need to "}
          <span className="hl">
            keep up
          </span>
          {" and build."}
        </h2>
        <p>
          One membership. A short daily habit, a weekly win, and a library you can use the same day.
        </p>
      </div>
      {" "}
      <Gg />
    </div>
  );
}
