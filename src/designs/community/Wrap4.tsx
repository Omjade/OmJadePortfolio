import Tracks2 from "./Tracks2";

export default function Wrap4() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          Pick your track
        </span>
        <h2>
          {"Eight tracks. "}
          <span className="hl">
            One membership.
          </span>
        </h2>
        <p>
          Start where you are. Every track ends with something you built, and you can switch any time.
        </p>
      </div>
      {" "}
      <Tracks2 />
    </div>
  );
}
