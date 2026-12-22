import Acc from "./Acc";

export default function Do() {
  return (
    <section id="do" className="wrap" style={{ paddingBottom: "var(--sec)", display: "flex", flexDirection: "column", gap: "40px" }}>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            01 · Everything in one place
          </span>
          <h2 className="disp big-h" style={{ fontSize: "64px", lineHeight: "1" }}>
            Five things I do.
            <br />
            Pick your way in.
          </h2>
        </div>
        {" "}
        <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#3A3B3F" }}>
          <span className="hover">Hover each one to open it. </span>Most of it is free, and all of it comes from real work.
        </p>
        {" "}
      </div>
      {" "}
      <Acc />
      {" "}
    </section>
  );
}
