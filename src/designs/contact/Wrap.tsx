import Div2 from "./Div2";

export default function Wrap() {
  return (
    <section className="wrap" style={{ paddingTop: "40px", paddingBottom: "104px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "flex-start" }}>
      {" "}
      <Div2 />
      {" "}
      <aside style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
        {" "}
        <div className="rise d1" style={{ background: "#0E0E0E", color: "#F4F4F1", borderRadius: "28px", padding: "30px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {" "}
          <span className="mono" style={{ color: "#C8F542", paddingBottom: "8px" }}>
            Prefer email?
          </span>
          {" "}
          <a href="mailto:omjade2854@gmail.com?subject=Hello%20Om" className="mail">
            <span>
              <span style={{ display: "block", fontSize: "13px", color: "#8A8C92" }}>
                General
              </span>
              <span style={{ fontWeight: "600" }}>
                omjade2854@gmail.com
              </span>
            </span>
            <span aria-hidden="true">
              ↗
            </span>
          </a>
          {" "}
          <a href="mailto:omjade2854@gmail.com?subject=Brand%20partnership" className="mail">
            <span>
              <span style={{ display: "block", fontSize: "13px", color: "#8A8C92" }}>
                Brand partnerships
              </span>
              <span style={{ fontWeight: "600" }}>
                omjade2854@gmail.com
              </span>
            </span>
            <span aria-hidden="true">
              ↗
            </span>
          </a>
          {" "}
          <a href="mailto:omjade2854@gmail.com?subject=Jade%20AI%20Labs%20project" className="mail" style={{ borderBottom: "1px solid #2A2B2E" }}>
            <span>
              <span style={{ display: "block", fontSize: "13px", color: "#8A8C92" }}>
                Jade AI Labs projects
              </span>
              <span style={{ fontWeight: "600" }}>
                omjade2854@gmail.com
              </span>
            </span>
            <span aria-hidden="true">
              ↗
            </span>
          </a>
          {" "}
        </div>
        {" "}
        <div className="rise d2" style={{ background: "#C8F542", borderRadius: "28px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <span className="mono" style={{ color: "#0E0E0E" }}>
            Quick question?
          </span>
          {" "}
          <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
            DMs are open too
          </span>
          {" "}
          <span style={{ fontSize: "15px", lineHeight: "1.6" }}>
            Instagram is the fastest way to reach me for anything short.
          </span>
          {" "}
          <a href="https://ig.me/m/omjade_2854" target="_blank" rel="noopener noreferrer" style={{ fontWeight: "700" }}>
            Message @omjade_2854 ↗
          </a>
          {" "}
        </div>
        {" "}
        <div className="rise d2" style={{ display: "flex", flexDirection: "column", paddingTop: "8px" }}>
          {" "}
          <span className="mono" style={{ paddingBottom: "6px" }}>
            Good to know
          </span>
          {" "}
          <details>
            <summary>
              Do you take paid brand partnerships?
            </summary>
            <p>
              Yes, for AI and tech products I'd genuinely use. Every sponsored post is clearly labelled.
            </p>
          </details>
          {" "}
          <details>
            <summary>
              Can Jade AI Labs work with my company?
            </summary>
            <p>
              Yes. Pick "An AI project" above and describe the task you want automated. The first call is free.
            </p>
          </details>
          {" "}
          <details style={{ borderBottom: "1px solid #E6E6E3" }}>
            <summary>
              I bought something and need help
            </summary>
            <p>
              Choose "Community or store help" and include the email you used to buy. I'll sort it out.
            </p>
          </details>
          {" "}
        </div>
        {" "}
      </aside>
      {" "}
    </section>
  );
}
