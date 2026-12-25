import type { Look } from "@/content/dot";

const ink = "#0E0E0E";
const line = { stroke: ink, strokeWidth: 3.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Colours come from dot.css, so Dot matches the section it is in.
// Drawn by hand in code: slightly uneven lines, one ink colour, flat fills. The face looks to the left, towards the page,
// so one eye shows even when only a slice of Dot peeks out.
const looks: Record<Look, React.ReactNode> = {
  sprout: <g className="ojd-top"><path d="M52 23c-1-6 0-9 2-13" fill="none" {...line} /><path d="M54 11c5-8 14-9 19-5-2 8-11 11-19 5Z" fill="var(--leaf)" {...line} /><path d="M53 14c-5-7-12-7-17-3 3 7 11 9 17 3Z" fill="var(--leaf)" {...line} /></g>,
  glasses: <g fill="none" {...line}><circle cx="28" cy="55" r="14" /><circle cx="61" cy="55" r="14" /><path d="M42 53c2-2 3-2 5 0M75 53l15-3" /></g>,
  paperhat: <g className="ojd-top"><path d="M20 31 50 3l35 26c-22-6-44-6-65 2Z" fill="#FFF" {...line} /><path d="M50 4l3 19M34 24l8-7M38 26l6-5M62 17l9 6" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" /></g>,
  hardhat: <g className="ojd-top"><path d="M23 31C24 14 36 6 52 6s29 9 30 23Z" fill="var(--hat)" {...line} /><path d="M46 7c-2 7-2 12-1 18M59 7c2 7 2 12 1 18" fill="none" {...line} strokeWidth="2.4" /><path d="M14 33c25-6 51-6 76-2" fill="none" {...line} strokeWidth="7" /><path d="M15 33c25-6 50-6 74-2" fill="none" stroke="var(--hat)" strokeWidth="2.4" strokeLinecap="round" /></g>,
  headphones: <g><path d="M12 56C10 26 29 10 53 10s43 15 41 45" fill="none" {...line} strokeWidth="5" /><rect x="4" y="50" width="12" height="24" rx="6" fill="var(--hat)" {...line} /><rect x="88" y="48" width="12" height="24" rx="6" fill="var(--hat)" {...line} /></g>,
  tag: <g className="ojd-top"><path d="M70 27c2-6 4-9 8-11" fill="none" {...line} strokeWidth="2.6" /><path d="m73 9 14-5 9 11-13 14-13-8Z" fill="#FFF" {...line} /><circle cx="87" cy="11" r="2" fill={ink} /></g>,
};

const Eye = ({ x }: { x: number }) => (
  <g className="ojd-eye">
    <ellipse cx={x} cy="55" rx="7.6" ry="9.6" fill={ink} />
    <circle cx={x - 2.4} cy="51" r="3.3" fill="#FFF" /><circle cx={x + 2.6} cy="59" r="1.6" fill="#FFF" />
  </g>
);

export default function DotArt({ look }: { look: Look }) {
  return (
    <svg className="ojd-art" viewBox="0 0 104 108" aria-hidden="true">
      <path d="M52 19c26-1 43 16 42 41-1 26-18 43-43 43S9 86 9 60c1-24 18-40 43-41Z" fill="var(--skin)" {...line} />
      <path d="M70 27c9 4 15 11 17 20" fill="none" stroke="#FFF" strokeWidth="4.5" strokeLinecap="round" opacity=".85" />
      <ellipse cx="20" cy="71" rx="6.5" ry="4.4" fill="#FF9C86" /><ellipse cx="70" cy="71" rx="6.5" ry="4.4" fill="#FF9C86" />
      {look === "headphones" && looks.headphones}
      <g className="ojd-eyes"><Eye x={29} /><Eye x={60} /></g>
      <path d="M38 69c2 7 11 7 13 0Z" fill="#0E0E0E" {...line} strokeWidth="2.4" /><path d="M42 73.4c2-1.4 4-1.4 5.4 0" fill="none" stroke="#FF7A59" strokeWidth="2.4" strokeLinecap="round" />
      {look !== "headphones" && looks[look]}
    </svg>
  );
}
