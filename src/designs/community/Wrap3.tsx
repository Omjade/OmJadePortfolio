import How2 from "./How2";

export default function Wrap3() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          How it works
        </span>
        <h2>
          {"Four steps. "}
          <span className="hl">
            Every week.
          </span>
        </h2>
        <p>
          No long course to get through. Read, pick, build, share, and come back tomorrow.
        </p>
      </div>
      {" "}
      <How2 />
    </div>
  );
}
