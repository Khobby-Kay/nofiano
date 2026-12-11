import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";
import { orderCustomer, queueMail, sendMail } from "@/lib/email";
import { orderStatusEmail } from "@/lib/email-templates";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "orders")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  const { status } = await req.json();
  const order = await db.order.update({
    where: { id },
    data: { status },
    include: { user: true },
  });
  await db.notification.create({
    data: {
      userId: order.userId,
      email: order.guestEmail,
      title: "Order update",
      body: `${order.reference} is now ${status.replaceAll("_", " ").toLowerCase()}.`,
      type: "order",
    },
  });
  const customer = orderCustomer(order);
  queueMail(() =>
    sendMail({
      to: customer.email,
      ...orderStatusEmail({ name: customer.name, reference: order.reference, status }),
    }),
  );
  await db.auditLog.create({
    data: { userId: session.id, action: "order.status", entity: "Order", entityId: id, meta: status },
  });
  return NextResponse.json({ ok: true });
}
