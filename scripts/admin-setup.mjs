// Sets the /admin password and phone code: npm run admin:setup
// Saves both values in .env.local (never committed) and shows what to copy into Vercel.
// Run it again to change the password or after losing the phone; that signs out every device.
import fs from "node:fs";
import { createHmac, randomBytes, scryptSync } from "node:crypto";
import readline from "node:readline";
import QRCode from "qrcode";

const ask = (q, hide) => new Promise((done) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true, historySize: 0 });
  rl.question(q, (a) => { rl.close(); if (hide) process.stdout.write("\n"); done(a.trim()); });
  if (hide) rl._writeToOutput = () => process.stdout.write(`\r\x1b[K${q}${"*".repeat(rl.line.length)}`); // stars instead of the password
});

if (!process.stdin.isTTY) { console.error("Run this in your own terminal."); process.exit(1); }
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const random = (n) => [...randomBytes(n)].map((b) => letters[b & 31]).join("");

console.log("\nSTEP 1 of 2: your password\n\nPress Enter and a strong password is made for you, or type your own (14 letters or more).\n");
let password = "";
while (!password) {
  const typed = await ask("Password: ", true);
  if (!typed) {
    password = random(20).toLowerCase().match(/.{5}/g).join("-");
    console.log(`\nYour password:  ${password}\n\nSave it in your password manager now. It is not shown again.`);
    await ask("Press Enter when it is saved. ");
  } else if (typed.length < 14) console.log("Too short: use 14 letters or more, or press Enter to have one made.");
  else if ((await ask("Same password again: ", true)) !== typed) console.log("The two didn't match. Try again.");
  else password = typed;
}

const salt = randomBytes(16);
const hash = `scrypt:${salt.toString("base64url")}:${scryptSync(password.normalize("NFKC"), salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString("base64url")}`;
const secret = random(32);

console.log("\nSTEP 2 of 2: your phone\n\nOpen Google Authenticator or Microsoft Authenticator, tap +, and scan this:\n");
console.log(await QRCode.toString(`otpauth://totp/omjade%20admin?secret=${secret}&issuer=omjade.com`, { type: "terminal", small: true }));
console.log(`Can't scan? Type this key in the app: ${secret}\n`);

// Same calculation as src/server/signin.ts. Nothing is saved until the phone shows the right code.
const key = Buffer.from([...secret].map((c) => letters.indexOf(c).toString(2).padStart(5, "0")).join("").match(/.{8}/g).map((b) => parseInt(b, 2)));
const codeAt = (step) => {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(step));
  const h = createHmac("sha1", key).update(msg).digest();
  return String((h.readUInt32BE(h[19] & 15) & 0x7fffffff) % 1_000_000).padStart(6, "0");
};
for (;;) {
  const code = (await ask("6-digit code from your phone: ")).replace(/\s/g, "");
  const now = Math.floor(Date.now() / 30_000);
  if ([now - 1, now, now + 1].some((step) => codeAt(step) === code)) break;
  console.log("That code didn't match. Wait for a new one and try again. Check that your phone sets its time automatically.");
}

const file = ".env.local";
const kept = (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "").split(/\r?\n/).filter((l) => l && !/^(ADMIN_PASSWORD_HASH|ADMIN_TOTP_SECRET|ADMIN_DEV_LOGIN)=/.test(l));
fs.writeFileSync(file, [...kept, `ADMIN_PASSWORD_HASH=${hash}`, `ADMIN_TOTP_SECRET=${secret}`, ""].join("\n"));

console.log("\nDONE. Your sign-in works on this computer now: http://localhost:3300/admin\n");
console.log("For the live site, add these two in Vercel (Settings, Environment Variables, Production and Preview, marked Sensitive), then redeploy:\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}\nADMIN_TOTP_SECRET=${secret}\n`);
console.log("First time only: these four random passwords are also needed in Vercel. Skip them if they are already there:\n");
for (const k of ["SESSION_SECRET", "CRON_SECRET", "KIT_WEBHOOK_SECRET", "GUMROAD_WEBHOOK_SECRET"]) console.log(`${k}=${randomBytes(32).toString("hex")}`);
console.log("\nThe first two are also saved in .env.local; the four are not, so copy them now. Don't share this screen or send these to anyone. Close it when you are done.");
process.stdin.destroy();
