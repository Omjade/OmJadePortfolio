import { describe, expect, it } from "vitest";
import { csvCell } from "@/lib/csv";

describe("csv export cells", () => {
  it("quotes and escapes", () => expect(csvCell('say "hi"')).toBe('"say ""hi"""'));
  it("neutralises formulas", () => {
    for (const v of ["=HYPERLINK(1)", "+1", "-1", "@SUM(A1)"]) expect(csvCell(v).startsWith(`"'`)).toBe(true);
  });
  it("handles empty values and dates", () => {
    expect(csvCell(null)).toBe('""');
    expect(csvCell(new Date("2026-12-22T00:00:00Z"))).toBe('"2026-12-22T00:00:00.000Z"');
  });
});

describe("csv import", () => {
  it("reads quoted cells, commas inside quotes and Windows line ends", async () => {
    const { parseCsv } = await import("@/lib/csv");
    expect(parseCsv('\uFEFFEmail,Name\r\n"a@b.co","Rao, Asha"\r\n\r\nc@d.co,"Say ""hi"""')).toEqual([{ email: "a@b.co", name: "Rao, Asha" }, { email: "c@d.co", name: 'Say "hi"' }]);
  });
});
