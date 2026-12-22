"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { checkContact, contactDetails, contactTopics } from "@/lib/rules";
import { submitForm } from "./submit";
import { attachTurnstile } from "./turnstile";
import { track } from "./track";

type Props = { children: ReactNode; className?: string; style?: CSSProperties; source?: string };

// Contact form. The design supplies the fields: radio "topic", and name, email, org, link, message.
// Saved first, then Om gets an email and the sender gets a confirmation.
export default function ContactForm({ children, className, style, source = "contact" }: Props) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<{ kind: "idle" | "sending" | "ok" | "error"; message?: string }>({ kind: "idle" });

  const token = useRef<() => Promise<string | undefined>>(async () => undefined);
  // ?topic=brand (from links on other pages) pre-selects the matching card
  useEffect(() => {
    if (ref.current) token.current = attachTurnstile(ref.current);
    const t = new URLSearchParams(window.location.search).get("topic");
    const map: Record<string, string> = { community: "help", events: "speaking", partnership: "brand" };
    const v = t ? map[t] ?? t : null;
    // ?need=, ?industry= and ?service= (from Labs cards) fill in what the visitor already chose
    const q = new URLSearchParams(window.location.search);
    const need = q.get("need")?.slice(0, 120);
    const box = ref.current?.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (need && box && !box.value) box.value = `I need: ${need}. `;
    for (const k of ["industry", "service"]) {
      const el = ref.current?.querySelector<HTMLSelectElement>(`select[name="d_${k}"]`);
      const val = q.get(k);
      if (el && val && [...el.options].some((o) => o.value === val)) el.value = val;
    }
    if (v && (contactTopics as readonly string[]).includes(v)) {
      const el = ref.current?.querySelector<HTMLInputElement>(`input[name="topic"][value="${v}"]`);
      if (el) el.checked = true;
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    for (const k of ["topic", "name", "email", "org", "link", "message", "fax", ...Object.keys(contactDetails)]) data[k] = String(fd.get(k) || "");
    data.source = source;
    const err = checkContact({ name: data.name, email: data.email, message: data.message });
    if (err) {
      setState({ kind: "error", message: err.message });
      ref.current?.querySelector<HTMLElement>(`[name="${err.field}"]`)?.focus();
      return;
    }
    setState({ kind: "sending" });
    const turnstile = await token.current();
    const res = await submitForm("/api/contact", turnstile ? { ...data, turnstile } : data);
    setState({ kind: res.ok ? "ok" : "error", message: res.message });
    if (res.ok) {
      ref.current?.reset();
      track("Contact", { topic: data.topic });
    }
  }

  return (
    <form ref={ref} action="/api/contact" method="post" className={className} style={style} onSubmit={onSubmit} noValidate aria-busy={state.kind === "sending"}>
      <input type="hidden" name="source" value={source} />
      <label className="sr-only" aria-hidden="true">
        Fax
        <input type="text" name="fax" tabIndex={-1} autoComplete="off" />
      </label>
      {children}
      <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 15, fontWeight: 600, color: state.kind === "error" ? "#B42318" : "#0E0E0E" }}>
        {state.kind === "sending" ? "Sending..." : state.message}
      </p>
    </form>
  );
}
