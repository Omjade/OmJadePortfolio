import Reveal from "./Reveal";

export default function Wrap() {
  return (
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
      {" "}
      <div className="stage reveal" style={{ flex: "1 1 520px", minWidth: "0" }} aria-label="Latest posts">
        {" "}
        <div className="dev" style={{ left: "0", top: "70px", width: "64%", aspectRatio: "16 / 9", borderRadius: "16px", border: "8px solid #26272B", overflow: "hidden", animationDelay: "-2s" }}>
          <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#1C1D20", color: "#A3A6AD" }}>
            Latest YouTube video
          </div>
        </div>
        {" "}
        <div className="dev" style={{ right: "0", top: "230px", width: "40%", background: "#FFFFFF", color: "#0E0E0E", borderRadius: "16px", overflow: "hidden", animationDelay: "-4s" }}>
          {" "}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 14px" }}>
            <span style={{ width: "30px", height: "30px", borderRadius: "999px", background: "#0E0E0E", flex: "none" }} />
            <span style={{ display: "flex", flexDirection: "column" }}>
              <b style={{ fontSize: "13px" }}>
                Om Jade
              </b>
              <span style={{ fontSize: "11px", color: "#55575C" }}>
                Agentic AI Engineer
              </span>
            </span>
          </div>
          {" "}
          <div data-picture-slot="" className="slot" style={{ aspectRatio: "4 / 3", background: "#E6E6E0", color: "#55575C" }}>
            Latest LinkedIn post
          </div>
          {" "}
        </div>
        {" "}
        <div className="dev" style={{ left: "33%", top: "0", width: "34%", aspectRatio: "9 / 18.5", borderRadius: "36px", border: "9px solid #2A2B2E", overflow: "hidden", zIndex: "2", boxShadow: "0 50px 90px rgba(0,0,0,.65)" }}>
          {" "}
          <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#26272B", color: "#A3A6AD", position: "absolute", inset: "0" }}>
            Latest reel
          </div>
          {" "}
          <span style={{ position: "absolute", left: "12px", top: "14px", display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(14,14,14,.7)", borderRadius: "999px", padding: "5px 10px", fontSize: "11px", fontWeight: "600", color: "#F4F4F1" }}>
            <span className="dot" />
            New
          </span>
          {" "}
          <span style={{ position: "absolute", right: "10px", bottom: "60px", display: "flex", flexDirection: "column", gap: "14px" }} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="2">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="2">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="2">
              <path d="M21 4L3 11l7 2 2 7z" />
            </svg>
          </span>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <Reveal />
      {" "}
    </div>
  );
}
