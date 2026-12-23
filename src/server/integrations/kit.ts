import "server-only";

// Kit (email list). Adds the subscriber and tags them with the list they joined.
const API = "https://api.kit.com/v4";

export type Delivery = { status: "sent" | "skipped"; note?: string };

// Kit returns the existing tag when the name is taken, so each list finds or creates its own tag.
const tags = new Map<string, number>();
async function tagFor(list: string): Promise<number> {
  const known = tags.get(list);
  if (known) return known;
  const { tag } = (await call("/tags", { name: list })) as { tag: { id: number } };
  tags.set(list, tag.id);
  return tag.id;
}

async function call(path: string, body: unknown): Promise<unknown> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Kit-Api-Key": process.env.KIT_API_KEY! },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Kit ${path} ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

export async function kitSubscribe(p: { email: string; name?: string | null; list: string; source?: string }): Promise<Delivery> {
  if (!process.env.KIT_API_KEY) return { status: "skipped", note: "KIT_API_KEY not set" };
  await call("/subscribers", { email_address: p.email, first_name: p.name || undefined, state: "active", fields: { source: p.source } });
  const tag = await tagFor(p.list);
  await call(`/tags/${tag}/subscribers`, { email_address: p.email });
  return { status: "sent", note: `tag ${p.list}` };
}
