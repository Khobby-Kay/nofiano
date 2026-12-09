import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.redirect(new URL("/login", req.url));
  const form = await req.formData();
  await db.user.update({
    where: { id: session.id },
    data: {
      name: String(form.get("name") || session.name),
      phone: String(form.get("phone") || "") || null,
      whatsapp: String(form.get("whatsapp") || "") || null,
    },
  });
  return NextResponse.redirect(new URL("/account/profile", req.url), { status: 303 });
}
