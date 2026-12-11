import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession, hashPassword } from "@/lib/auth";
import { queueMail, sendMail } from "@/lib/email";
import { welcomeEmail } from "@/lib/email-templates";

export async function POST(req: Request) {
  const { name, email, password, phone } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const exists = await db.user.findUnique({ where: { email: String(email).toLowerCase() } });
  if (exists) {
    const message = exists.googleId
      ? "This email already uses Google. Continue with Google."
      : "Email already registered";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  const user = await db.user.create({
    data: {
      name,
      email: String(email).toLowerCase(),
      phone,
      passwordHash: await hashPassword(password),
    },
  });
  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
  queueMail(() => sendMail({ to: user.email, ...welcomeEmail({ name: user.name }) }));
  return NextResponse.json({ ok: true });
}
