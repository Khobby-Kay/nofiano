import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";
import { pesewas, slugify } from "@/lib/utils";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "products")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  const body = await req.json();
  const product = await db.product.update({
    where: { id },
    data: {
      name: body.name,
      slug: body.slug || slugify(body.name),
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
    },
  });
  await db.inventory.upsert({
    where: { productId: id },
    update: { quantity: Number(body.stock || 0) },
    create: { productId: id, quantity: Number(body.stock || 0) },
  });
  if (body.image) {
    await db.productImage.deleteMany({ where: { productId: id } });
    await db.productImage.create({ data: { productId: id, url: body.image, alt: body.name } });
  }
  return NextResponse.json({ id: product.id });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "products")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  try {
    await db.productImage.deleteMany({ where: { productId: id } });
    await db.productVariant.deleteMany({ where: { productId: id } });
    await db.inventory.deleteMany({ where: { productId: id } });
    await db.wishlistItem.deleteMany({ where: { productId: id } });
    await db.review.deleteMany({ where: { productId: id } });
    await db.farmBatch.deleteMany({ where: { productId: id } });
    await db.shipmentProduct.deleteMany({ where: { productId: id } });
    await db.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Product is linked to an order and cannot be deleted." }, { status: 409 });
  }
}
