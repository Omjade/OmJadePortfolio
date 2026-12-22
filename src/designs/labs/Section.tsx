import Lmq from "./Lmq";

export default function Section() {
  return (
    <section style={{ padding: "var(--sec) 0", borderBottom: "1px solid #152620" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "20px", flexWrap: "wrap", paddingBottom: "28px" }}>
        <span className="mono">
          Works with what you already use
        </span>
        <span style={{ fontSize: "14px", color: "#8DA098" }}>
          and anything else with an API
        </span>
      </div>
      {" "}
      <Lmq />
    </section>
  );
}
