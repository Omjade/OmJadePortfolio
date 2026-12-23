import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, it } from "vitest";
import { lockFolder } from "@/server/db/lock";

it("keeps a second server out of the local database, and ignores a stopped one", () => {
  const dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "omjade-lock-")), "db");
  fs.writeFileSync(`${dir}.lock`, String(process.ppid)); // another running process
  expect(() => lockFolder(dir)).toThrow(/in use by another server/);
  fs.writeFileSync(`${dir}.lock`, "999999999"); // not running
  expect(() => lockFolder(dir)).not.toThrow();
  expect(fs.readFileSync(`${dir}.lock`, "utf8")).toBe(String(process.pid));
});
