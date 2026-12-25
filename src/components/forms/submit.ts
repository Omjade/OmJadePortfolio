import type { FormResult } from "@/lib/rules";
import { getArrival } from "@/lib/arrival";

// Sends a form as JSON with the page address, the first page of the visit and any campaign tags. Never throws.
export async function submitForm(endpoint: string, data: Record<string, string>): Promise<FormResult> {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = { ...getArrival() };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"]) {
    const v = params.get(k);
    if (v) utm[k] = v.slice(0, 200);
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ ...data, page: window.location.pathname, utm }),
    });
    const json = (await res.json().catch(() => null)) as FormResult | null;
    if (json && typeof json.ok === "boolean") return json;
    return { ok: false, message: "Something went wrong. Please try again in a minute." };
  } catch {
    return { ok: false, message: "You seem to be offline. Your text is still here; try again when you're connected." };
  }
}
