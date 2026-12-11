import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";
import { shipmentStatusLabel } from "@/lib/utils";
import { orderCustomer, queueMail, sendMail } from "@/lib/email";
import { shipmentEmail } from "@/lib/email-templates";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "shipments")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  const { status } = await req.json();
  const shipment = await db.shipment.update({
    where: { id },
    data: { status },
    include: { fulfilmentGroups: { include: { order: { include: { user: true } } } } },
  });
  for (const group of shipment.fulfilmentGroups) {
    await db.notification.create({
      data: {
        userId: group.order.userId,
        email: group.order.guestEmail,
        title: `Shipment ${shipment.reference} update`,
        body: `${shipment.name} is now ${shipmentStatusLabel(status)}.`,
        type: "shipment",
      },
    });
    const customer = orderCustomer(group.order);
    queueMail(() =>
      sendMail({
        to: customer.email,
        ...shipmentEmail({
          name: customer.name,
          orderReference: group.order.reference,
          shipmentName: shipment.name,
          status,
        }),
      }),
    );
    if (status === "READY") {
      await db.preOrderDeposit.updateMany({
        where: { orderId: group.orderId, balancePesewas: { gt: 0 } },
        data: { balanceDue: true },
      });
    }
  }
  return NextResponse.json({ ok: true });
}
