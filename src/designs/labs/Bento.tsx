import Link from "next/link";


export default function Bento() {
  return (
    <div className="bento reveal">
      {" "}
      <Link href="/labs/ai-agents" className="bx" style={{ gridColumn: "span 3", gridRow: "span 2", background: "linear-gradient(160deg,#0E2219,#0B1714 55%)" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span className="mono lime">
            01 · AI Agents
          </span>
          <h3>
            Agents that answer, book and follow up
          </h3>
        </div>
        {" "}
        <div style={{ background: "#081310", border: "1px solid #152620", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingBottom: "8px", borderBottom: "1px solid #152620" }}>
            <span className="lg" style={{ width: "30px", height: "30px" }}>
              <svg role="img" aria-label="WhatsApp" width="16" height="16" viewBox="0 0 24 24">
                <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </span>
            <span style={{ fontSize: "13px", fontWeight: "600" }}>
              {"Bright Smile Dental "}
              <span style={{ color: "#8DA098", fontWeight: "400" }}>
                · AI assistant
              </span>
            </span>
          </div>
          {" "}
          <div className="chat">
            <span className="cm u" style={{ animationDelay: ".2s" }}>
              Hi! Do you have anything Saturday morning?
            </span>
            <span className="cm a" style={{ animationDelay: "1.4s" }}>
              Yes: 9:30 or 11:00 with Dr. Mehta. Which works?
            </span>
            <span className="cm u" style={{ animationDelay: "2.8s" }}>
              11 please
            </span>
            <span className="cm a" style={{ animationDelay: "4.0s" }}>
              Booked ✓ Reminder coming Friday evening.
            </span>
            <span className="typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <span className="more">
          AI agents →
        </span>
      </Link>
      {" "}
      <Link href="/labs/ai-automation" className="bx" style={{ gridColumn: "span 3" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span className="mono lime">
            02 · AI Automation
          </span>
          <h3>
            Workflows that run while you sleep
          </h3>
        </div>
        {" "}
        <div className="mini-flow">
          <span className="lg" style={{ width: "34px", height: "34px" }}>
            <svg role="img" aria-label="Gmail" width="18" height="18" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
            </svg>
          </span>
          <div className="pipe" />
          <span className="ai-chip">
            AI
          </span>
          <div className="pipe" />
          <span className="lg" style={{ width: "34px", height: "34px" }}>
            <svg role="img" aria-label="Google Sheets" width="18" height="18" viewBox="0 0 24 24">
              <path fill="#34A853" d="M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z" />
            </svg>
          </span>
          <div className="pipe" />
          <span className="lg" style={{ width: "34px", height: "34px" }}>
            <svg role="img" aria-label="HubSpot" width="18" height="18" viewBox="0 0 24 24">
              <path fill="#FF7A59" d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" />
            </svg>
          </span>
        </div>
        {" "}
      </Link>
      {" "}
      <Link href="/labs/ai-consulting" className="bx" style={{ gridColumn: "span 3" }}>
        {" "}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span className="mono lime">
              03 · AI Consulting
            </span>
            <h3>
              Know where AI pays off first
            </h3>
          </div>
          {" "}
          <div className="bars" style={{ width: "180px", flex: "none" }} aria-hidden="true">
            <i style={{ height: "35%" }} />
            <i style={{ height: "55%", animationDelay: ".1s" }} />
            <i className="hl" style={{ height: "100%", animationDelay: ".2s" }} />
            <i style={{ height: "45%", animationDelay: ".3s" }} />
            <i style={{ height: "70%", animationDelay: ".4s" }} />
          </div>
        </div>
        {" "}
      </Link>
      {" "}
      <Link href="/labs/ai-development" className="bx" style={{ gridColumn: "span 3" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span className="mono lime">
            04 · AI Development
          </span>
          <h3>
            Your AI product, from MVP to launch
          </h3>
        </div>
        {" "}
        <div className="code" aria-hidden="true">
          <span className="c">
            # answer from your own docs
          </span>
          {" "}
          <span className="k">
            const
          </span>
          {" answer = "}
          <span className="k">
            await
          </span>
          {" agent.run({ question, sources: "}
          <span className="s">
            "company-wiki"
          </span>
          {", approve: "}
          <span className="s">
            "human-for-refunds"
          </span>
          {" })"}
          <span className="cur" />
        </div>
      </Link>
      {" "}
      <Link href="/labs/ai-content" className="bx" style={{ gridColumn: "span 3" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span className="mono lime">
            05 · AI Content and Growth
          </span>
          <h3>
            Found on Google and in AI answers
          </h3>
        </div>
        {" "}
        <div className="serp" aria-hidden="true">
          <span className="q">
            best AI receptionist for dental clinics?
          </span>
          <span style={{ color: "#C7D1CB", lineHeight: "1.5" }}>
            {"For small clinics, an AI receptionist that books into your calendar and sends reminders is the fastest win… "}
            <span className="cite">
              ● your-clinic.com
            </span>
          </span>
        </div>
      </Link>
      {" "}
      <Link href="/labs/ai-websites" className="bx" style={{ gridColumn: "span 3" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span className="mono lime">06 · AI Websites</span>
          <h3>A website that answers and books</h3>
        </div>
        <div className="wb" aria-hidden="true">
          <div className="wb-p"><i /><i /><i /></div>
          <div className="wb-c"><span>Do you open on Sunday?</span><span className="a">Yes, 10 to 4. Shall I book you in?</span></div>
        </div>
      </Link>
      {" "}
      <Link href="/labs/voice-agents" className="bx" style={{ gridColumn: "span 3" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span className="mono lime">07 · AI Voice Agents</span>
          <h3>Every call answered, day and night</h3>
        </div>
        <div className="vc" aria-hidden="true">
          <span className="vc-b">On a call</span>
          <span className="vc-w">{[14, 26, 38, 22, 44, 30, 18, 36, 46, 28, 16, 34, 42, 24, 38, 20, 30, 44, 26, 14, 32, 22].map((h, i) => <i key={i} style={{ height: h, animationDelay: `${-i * 0.09}s` }} />)}</span>
          <span>01:42</span>
        </div>
      </Link>
      {" "}
      <Link href="/labs/custom-ai-solutions" className="bx any" style={{ gridColumn: "span 6" }}>
        <div className="any-t">
          <span className="mono lime">08 · Custom AI Solutions</span>
          <h3>Something else in mind? We build around your use case.</h3>
          <p>Bring any request. One team plans, designs, builds, launches and supports it, end to end.</p>
          <span className="more">Custom projects →</span>
        </div>
        <ol className="any-s" aria-hidden="true">
          {["Use case", "Plan", "Design", "Build", "Launch", "Support"].map((x) => <li key={x}>{x}</li>)}
        </ol>
      </Link>
    </div>
  );
}
