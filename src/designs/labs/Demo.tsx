import "./demo.css";

// Hero demo: a front-desk inbox on a laptop, with the same chat on the customer's phone.
// Everything shown is an example. On phones only the phone and one notification are shown.
const I = ({ id, n, s = 18 }: { id: string; n: string; s?: number }) => (
  <svg role="img" aria-label={n} width={s} height={s}><use href={`/sprites/labs.svg#${id}`} /></svg>
);
const WhatsApp = ({ s }: { s?: number }) => <I id="i231e3434" n="WhatsApp" s={s} />;
const Gmail = ({ s = 18 }: { s?: number }) => (
  <svg role="img" aria-label="Gmail" width={s} height={s} viewBox="0 0 24 24"><path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /></svg>
);
const Phone = ({ s = 18 }: { s?: number }) => (
  <svg role="img" aria-label="Phone call" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#1E7A58" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
);

const chat = [
  { me: false, t: "Hi! Do you have anything free this Saturday?", at: "10:02" },
  { me: true, t: "Hi Maya! Yes, 9:30 or 11:00 with Dr. Rao. Which suits you?", at: "10:02" },
  { me: false, t: "11 please. It's my first visit", at: "10:03" },
  { me: true, t: "Booked for Saturday at 11:00. I've sent a short form to fill in before you come.", at: "10:03" },
];
const at = (i: number) => ({ animationDelay: `${0.4 + i * 1.3}s` });

const inbox = [
  { who: "Maya Fernandes", what: "Booked for Saturday at 11:00", when: "10:03", icon: <WhatsApp s={14} />, on: true, c: "#F3C9B5" },
  { who: "Missed call", what: "Called back, wants a cleaning", when: "09:51", icon: <Phone s={14} />, c: "#CFE6DA" },
  { who: "Daniel Okafor", what: "Asked about payment plans", when: "09:37", icon: <Gmail s={13} />, c: "#D5D9F2" },
  { who: "Sana Mirza", what: "Moved Tuesday to Thursday", when: "09:12", icon: <WhatsApp s={14} />, c: "#F1E2A9" },
  { who: "Leo Martins", what: "Needs a person: billing", when: "08:48", icon: <I id="i1fae49bd" n="Instagram" s={14} />, c: "#E7CFE8", flag: true },
];
const done = [
  { t: "Checked the calendar", d: "2 free slots on Saturday", icon: <I id="i8f8dc67e" n="Google Calendar" /> },
  { t: "Booked the visit", d: "Sat 11:00, new patient, 45 min", icon: <I id="i8f8dc67e" n="Google Calendar" /> },
  { t: "Added the contact", d: "Maya Fernandes", icon: <I id="ie633be09" n="HubSpot" /> },
  { t: "Sent the form", d: "Reminder set for Friday, 6 pm", icon: <WhatsApp /> },
];
const initials = (n: string) => n.split(" ").map((x) => x[0]).slice(0, 2).join("");

export default function Demo() {
  return (
    <div id="demo" className="dm wrap rise d3">
      <div className="dm-lap" role="img" aria-label="Example: an AI front desk answers a WhatsApp message, checks the calendar, books the visit and updates the contact list">
        <div className="dm-scr" aria-hidden="true">
          <div className="dm-bar"><i /><i /><i /><span>Bright Smile Dental · Front desk</span></div>
          <div className="dm-app">
            <div className="dm-in">
              <div className="dm-h"><b>Inbox</b><em>12 handled today</em></div>
              {inbox.map((x) => (
                <div key={x.who} className={`dm-row${x.on ? " on" : ""}`}>
                  <span className="dm-av" style={{ background: x.c }}>{x.who === "Missed call" ? <Phone s={15} /> : initials(x.who)}</span>
                  <span className="dm-tx"><b>{x.who}</b><small>{x.what}</small></span>
                  <span className="dm-mt"><small>{x.when}</small>{x.flag ? <u>You</u> : x.icon}</span>
                </div>
              ))}
            </div>
            <div className="dm-ch">
              <div className="dm-h"><b>Maya Fernandes</b><em><WhatsApp s={13} /> WhatsApp</em></div>
              <div className="dm-msgs">
                {chat.map((m, i) => <p key={m.t} className={m.me ? "me an" : "an"} style={at(i)}>{m.t}<small>{m.at}</small></p>)}
              </div>
              <div className="dm-type"><span>Assistant is replying for you</span><b>Take over</b></div>
            </div>
            <div className="dm-dn">
              <div className="dm-h"><b>Done for you</b></div>
              {done.map((x, i) => (
                <div key={x.t} className="dm-st an" style={at(i + 1.6)}>
                  <span className="dm-ic">{x.icon}</span>
                  <span className="dm-tx"><b>{x.t}</b><small>{x.d}</small></span>
                  <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#1E7A58" /><path d="M4.6 8.2l2.3 2.3 4.5-4.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              ))}
              <div className="dm-day an" style={at(4.4)}><small>Saturday</small><span>09:30 <i>Open</i></span><span className="bk">11:00 <i>Maya F.</i></span><span>12:15 <i>Leo M.</i></span></div>
            </div>
          </div>
        </div>
        <div className="dm-base" aria-hidden="true" />
      </div>
      <div className="dm-ph" role="img" aria-label="Example: the same chat on the customer's phone">
        <div className="dm-glass" aria-hidden="true">
          <div className="dm-isl"><b>10:03</b><i /><span>5G</span></div>
          <div className="dm-to"><span className="dm-av" style={{ background: "#1E7A58", color: "#fff" }}>BS</span><span className="dm-tx"><b>Bright Smile Dental</b><small>Business account</small></span></div>
          <div className="dm-msgs wa">
            {chat.map((m, i) => <p key={m.t} className={m.me ? "an" : "me an"} style={at(i)}>{m.t}<small>{m.at}</small></p>)}
          </div>
          <div className="dm-inp">Message</div>
        </div>
      </div>
      <div className="dm-note an" style={at(3.6)} aria-hidden="true">
        <span className="dm-ic"><I id="i8f8dc67e" n="Google Calendar" s={22} /></span>
        <span className="dm-tx"><b>New booking</b><small>Maya F., Saturday at 11:00</small></span>
        <small>now</small>
      </div>
    </div>
  );
}
