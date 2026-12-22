import Roads from "./Roads";

export default function Wrap2() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          Roadmaps
        </span>
        <h2>
          {"A learning path "}
          <span className="hl">
            for who you are.
          </span>
        </h2>
        <p>
          Each roadmap is four stages of free resources, with one project at the end so you have proof you can do it.
        </p>
      </div>
      {" "}
      <Roads />
    </div>
  );
}
