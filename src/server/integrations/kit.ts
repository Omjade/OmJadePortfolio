import "server-only";

// Kit (email list). Adds the subscriber and tags them with the list they joined.
// KIT_TAGS maps lists to Kit tag ids, e.g. {"weekly":123,"daily-brief":456}.
const API = "https://api.kit.com/v4";

export type Delivery = { status: "sent" | "skipped"; note?: string };

function tagFor(list: string): string | undefined {
  try {
    const map = JSON.parse(process.env.KIT_TAGS || "{}") as Record<string, string | number>;
    return map[list] ? String(map[list]) : undefined;
  } catch {
    return undefined;
  }
}

async function call(path: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Kit-Api-Key": process.env.KIT_API_KEY! },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Kit ${path} ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function kitSubscribe(p: { email: string; name?: string | null; list: string; source?: string }): Promise<Delivery> {
  if (!process.env.KIT_API_KEY) return { status: "skipped", note: "KIT_API_KEY not set" };
  await call("/subscribers", { email_address: p.email, first_name: p.name || undefined, state: "active", fields: { source: p.source } });
  const tag = tagFor(p.list);
  if (tag) await call(`/tags/${tag}/subscribers`, { email_address: p.email });
  return { status: "sent", note: tag ? `tag ${tag}` : "no tag configured" };
}
