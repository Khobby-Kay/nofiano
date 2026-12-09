import { NextResponse } from "next/server";
import { markPaymentSuccess, verifyPaystack } from "@/lib/payments";

export async function POST(req: Request) {
  const { reference } = await req.json();
  if (!reference) return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  const verified = await verifyPaystack(reference);
  if (!verified.success) {
    return NextResponse.json({ error: "Payment not verified" }, { status: 400 });
  }
  const payment = await markPaymentSuccess(
    reference,
    verified.amountPesewas,
    verified.channel,
    verified.raw,
  );
  if (!payment) return NextResponse.json({ error: "Unknown payment" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
