import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { pesewas, requestReference } from "@/lib/utils";

export async function POST(req: Request) {
  const form = await req.formData();
  const session = await getSession();
  const budget = String(form.get("budget") || "");
  const created = await db.sourcingRequest.create({
    data: {
      reference: requestReference(),
      userId: session?.id,
      customerName: String(form.get("customerName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      productName: String(form.get("productName") || ""),
      description: String(form.get("description") || ""),
      category: String(form.get("category") || "") || null,
      imageUrl: String(form.get("imageUrl") || "") || null,
      productUrl: String(form.get("productUrl") || "") || null,
      originCountry: String(form.get("originCountry") || "") || null,
      quantity: Number(form.get("quantity") || 1),
      budgetPesewas: budget ? pesewas(Number(budget)) : null,
      deliveryLocation: String(form.get("deliveryLocation") || ""),
      instructions: String(form.get("instructions") || "") || null,
    },
  });
  await db.notification.create({
    data: {
      userId: session?.id,
      email: created.email,
      title: "Sourcing request received",
      body: `We received ${created.reference}. A sourcing officer will review it shortly.`,
      type: "sourcing",
    },
  });
  return NextResponse.json({ reference: created.reference });
}
