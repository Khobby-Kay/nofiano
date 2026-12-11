import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";
import { pesewas } from "@/lib/utils";
import { queueMail, sendMail } from "@/lib/email";
import { quotationEmail } from "@/lib/email-templates";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "quotations")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  const body = await req.json();
  const productCost = pesewas(Number(body.productCost));
  const sourcingFee = pesewas(Number(body.sourcingFee));
  const shipping = pesewas(Number(body.shipping));
  const total = productCost + sourcingFee + shipping;
  const request = await db.sourcingRequest.update({
    where: { id },
    data: {
      status: "QUOTED",
      quotations: {
        create: {
          productCostPesewas: productCost,
          sourcingFeePesewas: sourcingFee,
          shippingPesewas: shipping,
          totalPesewas: total,
          notes: body.notes,
        },
      },
    },
  });
  await db.notification.create({
    data: {
      userId: request.userId,
      email: request.email,
      title: "Your sourcing quotation is ready",
      body: `${request.reference} has a quotation of GHS ${(total / 100).toFixed(2)}.`,
      type: "quotation",
    },
  });
  queueMail(() =>
    sendMail({
      to: request.email,
      ...quotationEmail({ name: request.customerName, reference: request.reference, totalPesewas: total }),
    }),
  );
  return NextResponse.json({ ok: true });
}
