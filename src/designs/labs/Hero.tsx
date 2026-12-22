import Demo from "./Demo";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap" style={{ paddingTop: "84px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "26px" }}>
        {" "}
        <span className="eyebrow rise">
          <span className="pulse" />
          AI agency for agents, automation and custom builds
        </span>
        {" "}
        <h1 className="disp hero-h rise d1" style={{ color: "#0B1A15" }}>
          AI agents that run
          <br />
          {"your "}
          <span className="sf jade-deep">
            busywork.
          </span>
        </h1>
        {" "}
        <p className="rise d2" style={{ margin: "0", fontSize: "19px", lineHeight: "1.55", color: "#3E5249", maxWidth: "560px" }}>
          We build agents, automations and custom AI systems around your use case, from first idea to live system. You keep the code and the control.
        </p>
        {" "}
        <div className="rise d3" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <a href="#demo" className="btn hb-dark">
            {"See it work "}
            <span className="ar" aria-hidden="true">
              →
            </span>
          </a>
          <a href="#library" className="btn hb-line">
            Browse automations
          </a>
        </div>
        {" "}
      </div>
      {" "}
      <Demo />
    </section>
  );
}
