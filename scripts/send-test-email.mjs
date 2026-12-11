import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const envText = fs.readFileSync(path.join(root, ".env"), "utf8");

function env(key) {
  const match = envText.match(new RegExp(`^${key}=(.*)$`, "m"));
  if (!match) return "";
  let value = match[1].trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }
  return value.trim();
}

const key = env("RESEND_API_KEY");
const from = env("EMAIL_FROM") || "Nofiano <info@nofiano.com>";
const to = env("ADMIN_EMAIL") || "info@nofiano.com";

if (!key) {
  console.log("RESEND_API_KEY is empty in .env — paste the key from Resend, save the file, then run this again.");
  process.exit(1);
}

async function send(fromAddress) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [to],
      subject: "Nofiano email test",
      html: "<p>This is a Nofiano production email test. If you received this, Resend is working.</p>",
      text: "This is a Nofiano production email test. If you received this, Resend is working.",
    }),
  });
  const body = await res.text();
  return { ok: res.ok, status: res.status, body };
}

const primary = await send(from);
console.log("from", from, "to", to, "status", primary.status);
if (primary.ok) {
  console.log("Resend accepted the test email.");
  process.exit(0);
}

console.log("Resend rejected the first send:", primary.body.slice(0, 400));

if (primary.status === 403 || primary.body.includes("domain")) {
  const fallbackFrom = "Nofiano <onboarding@resend.dev>";
  const fallback = await send(fallbackFrom);
  console.log("fallback from", fallbackFrom, "status", fallback.status);
  if (fallback.ok) {
    console.log("API key works. Verify nofiano.com in Resend so mail can send from info@nofiano.com.");
    process.exit(0);
  }
  console.log("fallback rejected:", fallback.body.slice(0, 400));
}

process.exit(1);
