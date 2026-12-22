import Terms from "./Terms";

export default function Wrap3() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          Guides
        </span>
        <h2>
          {"The words you keep hearing, "}
          <span className="hl">
            explained simply.
          </span>
        </h2>
        <p>
          Every guide opens with a short answer, then a picture, then real examples. Read the first lines and you already get it.
        </p>
      </div>
      {" "}
      <Terms />
    </div>
  );
}
