import Bento from "./Bento";

export default function Wrap2() {
  return (
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            What we build
          </span>
          <h2 className="disp big" style={{ fontSize: "56px", lineHeight: "1" }}>
            Five services. All of them
            <br />
            <span className="lime">
              shipped,
            </span>
            {" not just slide decks."}
          </h2>
        </div>
      </div>
      {" "}
      <Bento />
    </div>
  );
}
