import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, hasPermission } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !hasPermission(session.role, "products")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await params;
  const body = await req.json();
  const rating = Math.max(1, Math.min(5, Number(body.rating) || 5));
  const title = String(body.title || "").trim();
  const text = String(body.body || "").trim();
  if (!title || !text) {
    return NextResponse.json({ error: "Title and review are required." }, { status: 400 });
  }
  const review = await db.review.create({
    data: {
      productId: id,
      userId: session.id,
      rating,
      title,
      body: text,
      verified: true,
    },
  });
  return NextResponse.json({ id: review.id });
}
