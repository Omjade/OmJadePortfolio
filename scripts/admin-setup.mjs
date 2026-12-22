// Sets the /admin password and phone code: npm run admin:setup
// Saves both values in .env.local (never committed) and shows what to copy into Vercel.
// Run it again to change the password or after losing the phone; that signs out every device.
import fs from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import readline from "node:readline";
import QRCode from "qrcode";

const ask = (q) => new Promise((done) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); done(a); });
  rl._writeToOutput = () => {}; // don't show the password while typing
});

if (!process.stdin.isTTY) { console.error("Run this in your own terminal."); process.exit(1); }
console.log("Choose a password of at least 14 characters. Four or more random words work well.\nNothing shows while you type.");
const password = await ask("Password: ");
if (password.length < 14) { console.error("Too short: use at least 14 characters. Nothing was changed."); process.exit(1); }
if ((await ask("Same password again: ")) !== password) { console.error("The two didn't match. Nothing was changed."); process.exit(1); }

const salt = randomBytes(16);
const hash = `scrypt:${salt.toString("base64url")}:${scryptSync(password.normalize("NFKC"), salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString("base64url")}`;
const secret = [...randomBytes(32)].map((b) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"[b & 31]).join("");

const file = ".env.local";
const kept = (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "").split(/\r?\n/).filter((l) => l && !/^(ADMIN_PASSWORD_HASH|ADMIN_TOTP_SECRET|ADMIN_DEV_LOGIN)=/.test(l));
fs.writeFileSync(file, [...kept, `ADMIN_PASSWORD_HASH=${hash}`, `ADMIN_TOTP_SECRET=${secret}`, ""].join("\n"));

console.log("\n1. Scan this with an authenticator app (Google Authenticator, Microsoft Authenticator or 1Password):\n");
console.log(await QRCode.toString(`otpauth://totp/omjade%20admin?secret=${secret}&issuer=omjade.com`, { type: "terminal", small: true }));
console.log(`   Can't scan? Type this key in the app: ${secret}\n`);
console.log("2. In Vercel, Settings, Environment Variables, add these two (Production and Preview, marked Sensitive):\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}\nADMIN_TOTP_SECRET=${secret}\n`);
console.log("3. Restart the local site, or redeploy on Vercel. Don't share this screen, and clear it when you are done.");
