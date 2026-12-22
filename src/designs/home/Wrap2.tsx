import Link from "next/link";


export default function Wrap2() {
  return (
    <div className="wrap" style={{ display: "flex", flexDirection: "column" }}>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", paddingBottom: "10px" }}>
        <span className="mono">
          03 · Updates itself every time I publish
        </span>
        <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <span className="dot" />
          Live
        </span>
      </div>
      {" "}
      <div className="np reveal" style={{ textAlign: "center", padding: "22px 0 14px" }}>
        <h2 className="disp big-h" style={{ fontSize: "104px", lineHeight: ".9", letterSpacing: "-.055em" }}>
          The Latest
        </h2>
      </div>
      {" "}
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", padding: "10px 0", borderTop: "1px solid #0E0E0E", borderBottom: "3px solid #0E0E0E" }}>
        <span className="kick">
          Vol. 1 · No. 51
        </span>
        <span className="kick">
          Saturday, 19 December 2026
        </span>
        <span className="kick">
          AI, explained · Free edition
        </span>
      </div>
      {" "}
      <div className="np-grid reveal" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.7fr) minmax(0,1fr) minmax(0,1fr)", paddingTop: "28px" }}>
        {" "}
        <Link href="/blog" className="col" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <span className="kick">
            <span style={{ background: "#C8F542", padding: "3px 8px" }}>
              Top story
            </span>
            {" · AI News"}
          </span>
          {" "}
          <span className="np-h" style={{ fontSize: "46px", letterSpacing: "-.035em", lineHeight: "1.02" }}>
            OpenAI's Skydive can now use your Mac while you talk
          </span>
          {" "}
          <div style={{ aspectRatio: "16 / 9", overflow: "hidden" }}>
            <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#0E0E0E", color: "#A3A6AD" }}>
              Lead story image
            </div>
          </div>
          {" "}
          <p className="dek" style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A3B3F" }}>
            Older computer-use tools worked from screenshots, one step at a time. This one watches your screen as you speak. Here's what it really does, who can use it today, and what it changes about how you work.
          </p>
          {" "}
          <span style={{ fontSize: "13px", color: "#55575C" }}>
            By Om Jade · 4 min read
          </span>
          {" "}
        </Link>
        {" "}
        <div className="col" style={{ display: "flex", flexDirection: "column" }}>
          {" "}
          <Link href="/blog" className="story" style={{ borderTop: "0", paddingTop: "0" }}>
            <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
              <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#1C1D20", color: "#A3A6AD" }}>
                Image
              </div>
            </div>
            <span className="kick">
              AI News
            </span>
            <span className="np-h" style={{ fontSize: "22px" }}>
              Google's Gemini agent rolls out to everyone
            </span>
            <span style={{ fontSize: "13px", color: "#55575C" }}>
              3 min read
            </span>
          </Link>
          {" "}
          <Link href="/blog" className="story">
            <span className="kick">
              Explainer
            </span>
            <span className="np-h" style={{ fontSize: "22px" }}>
              What is an AI agent? A simple guide
            </span>
            <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#3A3B3F" }}>
              The difference between a chatbot and an agent, in one coffee break.
            </span>
          </Link>
          {" "}
        </div>
        {" "}
        <div className="col" style={{ display: "flex", flexDirection: "column" }}>
          {" "}
          <span className="kick" style={{ paddingBottom: "12px" }}>
            Also new
          </span>
          {" "}
          <a href="#free" className="story">
            <span className="kick" style={{ color: "#55575C" }}>
              Free guide
            </span>
            <span className="np-h" style={{ fontSize: "19px" }}>
              20 free AI courses that give you a certificate
            </span>
          </a>
          {" "}
          <a href="#" className="story">
            <span className="kick" style={{ color: "#55575C" }}>
              Video
            </span>
            <span className="np-h" style={{ fontSize: "19px" }}>
              [Latest video title]
            </span>
          </a>
          {" "}
          <a href="#" className="story">
            <span className="kick" style={{ color: "#55575C" }}>
              In the store
            </span>
            <span className="np-h" style={{ fontSize: "19px" }}>
              [Newest product name]
            </span>
          </a>
          {" "}
          <Link href="/blog" className="story" style={{ borderBottom: "1px solid #0E0E0E" }}>
            <span className="np-h" style={{ fontSize: "17px" }}>
              Read every story →
            </span>
          </Link>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
