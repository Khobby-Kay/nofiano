import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const { productId } = (await req.json()) as { productId?: string };
  if (!productId) return NextResponse.json({ error: "Missing product" }, { status: 400 });

  const existing = await db.wishlistItem.findUnique({
    where: { userId_productId: { userId: session.id, productId } },
  });
  if (existing) {
    await db.wishlistItem.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false });
  }
  await db.wishlistItem.create({ data: { userId: session.id, productId } });
  return NextResponse.json({ saved: true });
}
