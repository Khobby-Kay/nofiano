import { NextResponse } from "next/server";
import { createHmac } from "crypto";
import { markPaymentSuccess } from "@/lib/payments";

export async function POST(req: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  const raw = await req.text();
  if (secret) {
    const signature = req.headers.get("x-paystack-signature") || "";
    const expected = createHmac("sha512", secret).update(raw).digest("hex");
    if (signature !== expected) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  }
  const event = JSON.parse(raw);
  if (event.event === "charge.success") {
    await markPaymentSuccess(
      event.data.reference,
      event.data.amount,
      event.data.channel,
      event,
    );
  }
  return NextResponse.json({ received: true });
}
