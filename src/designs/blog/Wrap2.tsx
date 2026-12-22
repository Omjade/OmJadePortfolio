import Hubs from "./Hubs";

export default function Wrap2() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          Topic hubs
        </span>
        <h2>
          {"Go deep on "}
          <span className="hl">
            one topic.
          </span>
        </h2>
        <p>
          Each hub collects every guide, tutorial and comparison on one subject, in reading order.
        </p>
      </div>
      {" "}
      <Hubs />
    </div>
  );
}
