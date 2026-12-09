import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const body = (await req.json()) as { reference?: string; email?: string };
  const reference = String(body.reference || "").trim().toUpperCase();
  const email = String(body.email || "").trim().toLowerCase();
  if (!reference || !email) {
    return NextResponse.json({ error: "Reference and email are required" }, { status: 400 });
  }

  const order = await db.order.findFirst({
    where: {
      reference,
      OR: [{ guestEmail: { equals: email } }, { user: { email: { equals: email } } }],
    },
    include: { items: true },
  });
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

  return NextResponse.json({
    reference: order.reference,
    status: order.status,
    totalPesewas: order.totalPesewas,
    createdAt: order.createdAt,
    items: order.items.map((i) => ({ name: i.name, quantity: i.quantity })),
  });
}
