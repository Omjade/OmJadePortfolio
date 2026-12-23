import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

it("adds a subscriber to Kit and finds the list's tag by name, once", async () => {
  vi.stubEnv("KIT_API_KEY", "test");
  const calls: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
    calls.push(`${url.replace("https://api.kit.com/v4", "")} ${init.body}`);
    return Response.json(url.endsWith("/tags") ? { tag: { id: 7, name: "weekly" } } : { subscriber: { id: 1 } });
  }));
  const { kitSubscribe } = await import("@/server/integrations/kit");
  await kitSubscribe({ email: "a@example.com", list: "weekly" });
  expect(await kitSubscribe({ email: "b@example.com", list: "weekly" })).toEqual({ status: "sent", note: "tag weekly" });
  expect(calls.filter((c) => c.startsWith("/tags {"))).toEqual(['/tags {"name":"weekly"}']);
  expect(calls.at(-1)).toBe('/tags/7/subscribers {"email_address":"b@example.com"}');
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
