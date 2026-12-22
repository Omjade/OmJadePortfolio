import Reveal from "./Reveal";

export default function Library() {
  return (
    <section id="library" className="wrap" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)" }}>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px", paddingBottom: "28px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            Automation library
          </span>
          <h2 className="disp big" style={{ fontSize: "56px", lineHeight: "1" }}>
            20 automations we can
            <br />
            switch on for you.
          </h2>
        </div>
        <p style={{ margin: "0", maxWidth: "300px", fontSize: "14px", lineHeight: "1.6", color: "#8DA098" }}>
          Examples to start from, fitted to your tools. Need something different? We build it from scratch.
        </p>
      </div>
      {" "}
      <Reveal />
    </section>
  );
}
