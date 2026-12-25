"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { checkEmail, type List } from "@/lib/rules";
import { submitForm } from "./submit";
import { attachTurnstile } from "./turnstile";
import { track } from "./track";
import { followLinks } from "@/content/socials";
import "../follow-line.css";

type Props = {
  list: List;
  source: string; // where the form sits, e.g. home-hero
  children: ReactNode; // the design's own markup: an <input name="email"> and a submit button
  className?: string;
  style?: CSSProperties;
  statusStyle?: CSSProperties;
  id?: string;
};

// Email signup. Saves to our database first (via /api/subscribe), then the list is updated.
// Without JavaScript the form still posts and the visitor lands on a thank-you page.
export default function SubscribeForm({ list, source, children, className, style, statusStyle, id }: Props) {
  const [state, setState] = useState<{ kind: "idle" | "sending" | "ok" | "error"; message?: string }>({ kind: "idle" });
  const ref = useRef<HTMLFormElement>(null);
  const token = useRef<() => Promise<string | undefined>>(async () => undefined);
  useEffect(() => {
    if (ref.current) token.current = attachTurnstile(ref.current);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "sending") return; // double click guard
    const fd = new FormData(e.currentTarget);
    const data = { email: String(fd.get("email") || ""), fax: String(fd.get("fax") || ""), list, source };
    const problem = checkEmail(data.email);
    if (problem) {
      setState({ kind: "error", message: problem });
      ref.current?.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    setState({ kind: "sending" });
    const turnstile = await token.current();
    const res = await submitForm("/api/subscribe", { ...data, ...(turnstile && { turnstile }) });
    setState({ kind: res.ok ? "ok" : "error", message: res.message });
    if (res.ok) {
      ref.current?.reset();
      track("Signup", { list, source });
    }
  }

  return (
    <form ref={ref} id={id} action="/api/subscribe" method="post" className={className} style={style} onSubmit={onSubmit} noValidate aria-busy={state.kind === "sending"}>
      <input type="hidden" name="list" value={list} />
      <input type="hidden" name="source" value={source} />
      <label className="sr-only" aria-hidden="true">
        Fax
        <input type="text" name="fax" tabIndex={-1} autoComplete="off" />
      </label>
      {children}
      <p role="status" aria-live="polite" style={{ margin: 0, minHeight: state.kind === "idle" ? 0 : undefined, fontSize: 14, fontWeight: 600, ...statusStyle }}>
        {state.kind === "sending" ? "Sending..." : state.message}
      </p>
      {state.kind === "ok" && list !== "links" && (
        <p className="follow-after" style={statusStyle}>
          Follow me too: {followLinks().map((s, i) => <span key={s.brand}>{i > 0 && " · "}<a href={s.href} target="_blank" rel="noopener noreferrer me">{s.name}</a></span>)}
        </p>
      )}
    </form>
  );
}
