import fs from "node:fs";

// The embedded database breaks when two servers write to the same folder. The first one keeps a
// lock file fresh; a second one gets a clear error. A lock left by a stopped server is ignored.
const FRESH_MS = 15_000;

export function lockFolder(dir: string) {
  const file = `${dir}.lock`;
  try {
    const pid = Number(fs.readFileSync(file, "utf8"));
    const fresh = Date.now() - fs.statSync(file).mtimeMs < FRESH_MS;
    if (fresh && pid !== process.pid && running(pid)) throw new Error(`The database in ${dir} is in use by another server (process ${pid}). Stop it, or set PGLITE_DIR to another folder.`);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
  }
  const hold = () => fs.writeFileSync(file, String(process.pid));
  hold();
  setInterval(() => { try { hold(); } catch { /* folder removed */ } }, 5_000).unref();
}

function running(pid: number) {
  try { process.kill(pid, 0); return true; } catch (e) { return (e as NodeJS.ErrnoException).code === "EPERM"; }
}
