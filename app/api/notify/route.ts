import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { queueMail, sendMail } from "@/lib/email";
import { newsletterEmail } from "@/lib/email-templates";

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";
  let email = "";
  let type = "restock";
  if (contentType.includes("application/json")) {
    const body = (await req.json()) as { email?: string; type?: string };
    email = String(body.email || "");
    type = body.type || "newsletter";
  } else {
    const form = await req.formData();
    email = String(form.get("email") || "");
  }
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });
  await db.notification.create({
    data: {
      email,
      title: type === "newsletter" ? "Newsletter" : "Restock list",
      body:
        type === "newsletter"
          ? "Subscribed to Nofiano deals and flash sales."
          : "We'll email you when this product is available.",
      type,
    },
  });
  if (type === "newsletter") {
    queueMail(() => sendMail({ to: email, ...newsletterEmail() }));
  }
  if (contentType.includes("application/json")) return NextResponse.json({ ok: true });
  return NextResponse.redirect(new URL("/shop", req.url));
}
