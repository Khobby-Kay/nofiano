import { NextResponse } from "next/server";
import { z } from "zod";
import { adminInbox, queueMail, sendMail } from "@/lib/email";
import { contactAckEmail, contactAdminEmail } from "@/lib/email-templates";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  const { name, email, message } = parsed.data;
  queueMail(async () => {
    await sendMail({
      to: adminInbox(),
      replyTo: email,
      ...contactAdminEmail({ name, email, message }),
    });
    await sendMail({ to: email, ...contactAckEmail({ name }) });
  });
  return NextResponse.json({ ok: true });
}
