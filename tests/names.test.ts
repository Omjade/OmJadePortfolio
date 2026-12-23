import { describe, expect, it } from "vitest";
import { firstLine, hello, replyLink } from "@/server/integrations/mail-template";

describe("every reply uses the person's own name", () => {
  it("greets by name and copes without one", () => {
    expect(hello("Sarah Lee")).toBe("Hi Sarah Lee,");
    expect(hello(" J.R. Smith ")).toBe("Hi J.R. Smith,");
    expect(hello("")).toBe("Hi,");
    expect(firstLine("Sarah Lee")).toBe("Thanks, Sarah Lee.");
    expect(firstLine(null)).toBe("Thanks.");
  });
  it("leaves out names that carry a link", () => {
    for (const bad of ["Win at spam.com", "http://x.io", "www spam", "a@b"]) expect(hello(bad)).toBe("Hi,");
  });
  it("opens the reply with the name and the right brand", () => {
    const labs = decodeURIComponent(replyLink("a@example.com", "Sarah", "labs"));
    expect(labs).toContain("Re: your request to Jade AI Labs");
    expect(labs).toContain("Hi Sarah,");
    expect(decodeURIComponent(replyLink("a@example.com", "Sarah", "om"))).not.toContain("Om Jade");
  });
});
