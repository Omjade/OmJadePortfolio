import App2 from "./App2";

export default function Browser() {
  return (
    <div className="browser">
      <div className="br-bar">
        <i />
        <i />
        <i />
        <span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 40 40">
            <rect width="40" height="40" rx="12" fill="#0E0E0E" />
            <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
              mas
              <tspan fill="#C8F542">
                .
              </tspan>
            </text>
          </svg>
          <span style={{ font: "800 13px/1 var(--f-tight)", letterSpacing: "-.045em", color: "#0E0E0E", whiteSpace: "nowrap" }}>
            modern ai society
            <i style={{ color: "#C8F542", fontStyle: "normal" }}>
              .
            </i>
          </span>
        </span>
      </div>
      {" "}
      <App2 />
    </div>
  );
}
