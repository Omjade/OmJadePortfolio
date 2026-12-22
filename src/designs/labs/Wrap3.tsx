import IndGrid from "./IndGrid";

export default function Wrap3() {
  return (
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            Industries
          </span>
          <h2 className="disp big" style={{ fontSize: "56px", lineHeight: "1" }}>
            Built around how
            <br />
            {"your industry "}
            <span className="lime">
              works.
            </span>
          </h2>
        </div>
      </div>
      {" "}
      <IndGrid />
      {" "}
    </div>
  );
}
