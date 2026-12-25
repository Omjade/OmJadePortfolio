"use client";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { askQuestion, askTools } from "@/lib/ask-ai";

export default function AskLinks({ icons, footer }: { icons: Record<string, ReactNode>; footer: boolean }) {
  const path = usePathname();
  const [note, setNote] = useState("");
  const q = askQuestion(path);
  if (!q || (footer && /^\/(blog(?!\/topic)|news(?!\/weekly))\/[\w-]+\/[\w-]+$/.test(path))) return null;
  // On a phone the link may open the tool's app, and some apps drop the question. A copy is the backup everywhere.
  const copy = () => { navigator.clipboard?.writeText(q).then(() => setNote("Question copied too. If the chat opens empty, just paste."), () => {}); };
  return (
    <aside className={`ask-ai${footer ? " in-footer" : ""}`} aria-label="Ask AI about this page">
      <p className="ask-t"><b>{path === "/" || path === "/about" ? "Ask AI about Om Jade" : "Ask AI about this page"}</b><span>Pick your favourite AI tool. Your question is ready to send.</span></p>
      <div className="ask-l">
        {askTools.map((t) => (
          <a key={t.id} href={t.url(q)} target="_blank" rel="noopener noreferrer" onClick={copy}>
            {icons[t.id]}
            {t.name}
          </a>
        ))}
      </div>
      <p className="ask-n" role="status">{note}</p>
    </aside>
  );
}
