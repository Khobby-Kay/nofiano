import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { canManageStaff, getSession, hashPassword } from "@/lib/auth";
import { roleLabel, STAFF_ROLES } from "@/lib/roles";
import type { Role } from "@prisma/client";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || !canManageStaff(session.role)) {
    return NextResponse.json({ error: "Only a super admin can add staff." }, { status: 403 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim() || null;
  const whatsapp = String(body.whatsapp || "").trim() || phone;
  const password = String(body.password || "");
  const role = String(body.role || "") as Role;

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }
  if (!(STAFF_ROLES as readonly string[]).includes(role)) {
    return NextResponse.json({ error: "Choose a staff role." }, { status: 400 });
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing && existing.role !== "CUSTOMER") {
    return NextResponse.json({ error: "That email already belongs to staff." }, { status: 409 });
  }

  if (existing) {
    const data: { name: string; phone: string | null; whatsapp: string | null; role: Role; passwordHash?: string } = {
      name,
      phone,
      whatsapp,
      role,
    };
    if (password.length >= 8) data.passwordHash = await hashPassword(password);
    const user = await db.user.update({ where: { id: existing.id }, data });
    return NextResponse.json({ id: user.id, promoted: true });
  }

  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  const user = await db.user.create({
    data: {
      name,
      email,
      phone,
      whatsapp,
      role,
      passwordHash: await hashPassword(password),
    },
  });

  return NextResponse.json({ id: user.id, promoted: false, role: roleLabel(role) });
}
