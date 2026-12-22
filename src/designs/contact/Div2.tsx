import Rise from "./Rise";

export default function Div2() {
  return (
    <div style={{ flex: "1 1 600px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
      {" "}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {" "}
        <span className="mono rise">
          Contact
        </span>
        {" "}
        <h1 className="disp big-h rise d1" style={{ fontSize: "84px", lineHeight: ".98" }}>
          Let's talk.
        </h1>
        {" "}
        <p className="rise d2" style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#3A3B3F", maxWidth: "560px" }}>
          Tell me what you have in mind. I read every message myself and reply within two working days.
        </p>
        {" "}
      </div>
      {" "}
      <Rise />
      {" "}
    </div>
  );
}
