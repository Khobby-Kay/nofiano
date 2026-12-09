import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";
import { pesewas, slugify } from "@/lib/utils";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "products")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const slug = body.slug || slugify(body.name);
  const product = await db.product.create({
    data: {
      name: body.name,
      slug,
      description: body.description,
      categoryId: body.categoryId,
      channel: body.channel,
      availability: body.availability,
      pricePesewas: pesewas(Number(body.price)),
      paymentModel: body.paymentModel,
      depositPercent: Number(body.depositPercent || 100),
      shipmentId: body.shipmentId || null,
      unit: body.unit || "piece",
      featured: body.featured === "on",
      estimatedArrival: body.estimatedArrival || null,
      images: body.image ? { create: [{ url: body.image, alt: body.name }] } : undefined,
      inventory: { create: { quantity: Number(body.stock || 0) } },
    },
  });
  if (product.shipmentId) {
    await db.shipmentProduct.upsert({
      where: { shipmentId_productId: { shipmentId: product.shipmentId, productId: product.id } },
      update: {},
      create: { shipmentId: product.shipmentId, productId: product.id },
    });
  }
  return NextResponse.json({ id: product.id });
}
