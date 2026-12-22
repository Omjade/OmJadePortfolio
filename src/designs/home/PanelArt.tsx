import Pic from "@/components/Pic";
import BrandIcon, { type Brand } from "@/components/BrandIcon";

// The visual inside each open panel. Every picture is shown whole, never cropped.
export function ChatArt() {
  return (
    <div className="pm art-chat" aria-hidden="true">
      <p className="b-in">Hi, can I book a visit on Tuesday at 4?</p>
      <p className="b-out">4:00 is free. Shall I book it for you?</p>
      <p className="b-in">Yes please</p>
      <div className="tick"><i><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12.5l4 4L18.5 8" /></svg></i><div><b>Tuesday, 4:00 PM</b><small>Booked, with a reminder set</small></div></div>
      <small className="art-n">Example of an AI agent at work</small>
    </div>
  );
}

export function CoversArt({ src }: { src: string[] }) {
  return <div className="pm art-covers" aria-hidden="true">{src.map((x) => <div key={x}><Pic src={x} alt="" loading="lazy" sizes="250px" /></div>)}</div>;
}

export function LessonArt() {
  return (
    <div className="pm art-lesson" aria-hidden="true">
      <div className="scr">
        <em>mas<u>.</u></em>
        <i><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg></i>
        <b>Build your first AI agent</b>
        <span><u /></span>
      </div>
      <ol><li><b>1</b>Watch</li><li><b>2</b>Build</li><li><b>3</b>Share</li></ol>
    </div>
  );
}

export function PackArt({ src }: { src: string[] }) {
  return <div className="pm art-pack" aria-hidden="true">{src.map((x) => <div key={x}><Pic src={x} alt="" loading="lazy" sizes="400px" /></div>)}</div>;
}

const brands: Brand[] = ["openai", "claude", "gemini", "meta"];
export function ReadArt({ src }: { src: string }) {
  return (
    <div className="pm art-read" aria-hidden="true">
      <div className="post"><Pic src={src} alt="" loading="lazy" sizes="350px" /></div>
      <ul>{brands.map((b) => <li key={b}><BrandIcon name={b} size={30} /></li>)}</ul>
    </div>
  );
}

const icons = {
  build: <><rect x="5" y="8" width="14" height="11" rx="3.5" /><path d="M12 8V4M9.5 13v1.5M14.5 13v1.5" /></>,
  create: <><rect x="3" y="6" width="13" height="12" rx="3" /><path d="M16 10.5l5-3v9l-5-3" /></>,
  teach: <path d="M2.5 9L12 4.5 21.5 9 12 13.5zM6.5 11.2V16c3 2.6 8 2.6 11 0v-4.8" />,
  share: <><path d="M5 8.5h14l-1 11.5H6z" /><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" /></>,
  explain: <><path d="M5 4h10l4 4v12H5z" /><path d="M8.5 11h7M8.5 14.5h7" /></>,
};
// Number and name on top; a closed panel shows the number and an icon.
export function PanelTop({ n, label, icon, color }: { n: string; label: string; icon: keyof typeof icons; color: string }) {
  return (
    <div className="pn-top" style={{ color }}>
      <span className="pn-l">{n}<span> · {label}</span></span>
      <i className="pn-i" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg></i>
    </div>
  );
}
