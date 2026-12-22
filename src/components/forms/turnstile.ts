// Cloudflare Turnstile, loaded only when someone starts filling a form, and only when a site key is set.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; getResponse: (id: string) => string | undefined; reset: (id: string) => void };
let loading: Promise<TS | null> | null = null;

function load(): Promise<TS | null> {
  if (!SITE_KEY) return Promise.resolve(null);
  if (loading) return loading;
  loading = new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve((window as unknown as { turnstile?: TS }).turnstile ?? null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return loading;
}

// Attaches an invisible check to the form; returns a function that gives the current token.
export function attachTurnstile(form: HTMLFormElement): () => Promise<string | undefined> {
  let id: string | null = null;
  const holder = document.createElement("div");
  holder.style.display = "contents";
  const start = async () => {
    const ts = await load();
    if (!ts || id) return;
    form.appendChild(holder);
    id = ts.render(holder, { sitekey: SITE_KEY, size: "flexible", appearance: "interaction-only" });
  };
  form.addEventListener("focusin", start, { once: true });
  return async () => {
    if (!SITE_KEY) return undefined;
    await start();
    const ts = await load();
    if (!ts || !id) return undefined;
    for (let i = 0; i < 40; i++) {
      const t = ts.getResponse(id);
      if (t) return t;
      await new Promise((r) => setTimeout(r, 150));
    }
    return undefined;
  };
}
