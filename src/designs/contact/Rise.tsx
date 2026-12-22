import ContactForm from "@/components/forms/ContactForm";
export default function Rise() {
  return (
    <ContactForm className="rise d2" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {" "}
      <fieldset style={{ border: "0", padding: "0", margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
        {" "}
        <legend style={{ fontSize: "14px", fontWeight: "600", paddingBottom: "12px" }}>
          What's this about?
        </legend>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="brand" defaultChecked />
            <span>
              <b>
                Brand partnership
              </b>
              <small>
                Sponsored videos, reviews and campaigns
              </small>
            </span>
          </label>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="ai-project" />
            <span>
              <b>
                An AI project
              </b>
              <small>
                Jade AI Labs builds agents and automations
              </small>
            </span>
          </label>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="speaking" />
            <span>
              <b>
                Speaking or podcast
              </b>
              <small>
                Talks, panels, workshops and interviews
              </small>
            </span>
          </label>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="collab" />
            <span>
              <b>
                A collaboration
              </b>
              <small>
                Videos and projects with other creators
              </small>
            </span>
          </label>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="help" />
            <span>
              <b>
                Community or store help
              </b>
              <small>
                Questions about a purchase or membership
              </small>
            </span>
          </label>
          {" "}
          <label className="topic">
            <input type="radio" name="topic" defaultValue="other" />
            <span>
              <b>
                Just saying hi
              </b>
              <small>
                Feedback, ideas or a topic you want covered
              </small>
            </span>
          </label>
          {" "}
        </div>
        {" "}
      </fieldset>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(240px, 40%)), 1fr))", gap: "16px" }}>
        {" "}
        <div className="field">
          <label htmlFor="c-name">
            Your name
          </label>
          <input id="c-name" name="name" type="text" autoComplete="name" required maxLength={100} />
        </div>
        {" "}
        <div className="field">
          <label htmlFor="c-email">
            Email
          </label>
          <input id="c-email" name="email" type="email" autoComplete="email" required maxLength={254} />
        </div>
        {" "}
        <div className="field">
          <label htmlFor="c-org">
            Company or channel (optional)
          </label>
          <input id="c-org" name="org" type="text" autoComplete="organization" maxLength={200} />
        </div>
        {" "}
        <div className="field">
          <label htmlFor="c-link">
            Website or profile link (optional)
          </label>
          <input id="c-link" name="link" type="url" inputMode="url" maxLength={500} />
        </div>
        {" "}
      </div>
      {" "}
      <div className="field">
        <label htmlFor="c-msg">
          Your message
        </label>
        <textarea id="c-msg" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="A few lines on what you'd like to do, and any dates or budget that matter." />
      </div>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
        <button type="submit" className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF" }}>
          Send message →
        </button>
        <span style={{ fontSize: "13px", color: "#55575C" }}>
          Your details are only used to reply to you.
        </span>
      </div>
      {" "}
    </ContactForm>
  );
}
