import Cv from "./Cv";
import Log from "./Log";

export default function Stage() {
  return (
    <div className="stage">
      {" "}
      <div className="stage-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono" style={{ color: "#C7D1CB" }}>
          {"workflow · front-desk · "}
          <span style={{ color: "#6FDCAE" }}>
            active
          </span>
        </span>
        <span className="mono" style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}>
          <span className="blink" />
          demo run
        </span>
      </div>
      {" "}
      <Cv />
      {" "}
      <Log />
      {" "}
    </div>
  );
}
