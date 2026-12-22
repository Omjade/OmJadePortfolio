import ContactForm from "@/components/forms/ContactForm";
import { industries, services } from "@/content/labs";

// The Jade AI Labs request form. "full" adds country, phone, budget and start date.
export default function LabsForm({ source, title, button, full }: { source: string; title: string; button: string; full?: boolean }) {
  return (
    <div className="lt-form" id="form">
      <h2 className="disp">{title}</h2>
      <ContactForm source={source}>
        <input type="hidden" name="topic" value="ai-project" />
        <div className="lt-f2">
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Business name<input name="org" autoComplete="organization" maxLength={200} placeholder="Optional" /></label>
          <label>Website<input name="link" type="text" inputMode="url" autoComplete="url" maxLength={500} placeholder="Optional" /></label>
          {full && <label>Phone or WhatsApp<input name="d_phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Optional, with country code" /></label>}
          {full && <label>Country<input name="d_country" autoComplete="country-name" maxLength={80} placeholder="Where you work" /></label>}
          <label>Industry
            <select name="d_industry" defaultValue="">
              <option value="">Choose one</option>
              {industries.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
              <option value="other">Something else</option>
            </select>
          </label>
          <label>What you need
            <select name="d_service" defaultValue="">
              <option value="">Not sure yet</option>
              {services.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
            </select>
          </label>
          {full && <label>Budget in USD
            <select name="d_budget" defaultValue="">
              <option value="">Not decided yet</option>
              {["Under $1,000", "$1,000 to $5,000", "$5,000 to $15,000", "Over $15,000"].map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>}
          {full && <label>When to start
            <select name="d_timeline" defaultValue="">
              <option value="">Just exploring</option>
              {["As soon as possible", "Within a month", "In one to three months", "Later this year"].map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>}
        </div>
        <label>What should it do?<textarea name="message" rows={5} required minLength={10} maxLength={5000} placeholder="Describe the task or problem in your own words. No technical details needed." /></label>
        <button type="submit" className="btn b-lime">{button} <span className="ar" aria-hidden="true">→</span></button>
      </ContactForm>
      <p className="lt-fine">We use your details only to answer this request. See our <a href="/privacy">privacy page</a>.</p>
    </div>
  );
}
