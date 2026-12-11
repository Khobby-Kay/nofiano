import { db } from "./db";
import { adminInbox, orderCustomer, queueMail, sendMail } from "./email";
import { paymentAdminEmail, paymentReceiptEmail } from "./email-templates";

const PAYSTACK_INIT = "https://api.paystack.co/transaction/initialize";
const PAYSTACK_VERIFY = "https://api.paystack.co/transaction/verify/";

export function paystackEnabled() {
  return Boolean(process.env.PAYSTACK_SECRET_KEY);
}

export async function initializePaystack(opts: {
  email: string;
  amountPesewas: number;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
}) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return {
      authorizationUrl: `${opts.callbackUrl}?reference=${opts.reference}&demo=1`,
      accessCode: "demo",
      reference: opts.reference,
      demo: true as const,
    };
  }

  const res = await fetch(PAYSTACK_INIT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: opts.email,
      amount: opts.amountPesewas,
      reference: opts.reference,
      currency: "GHS",
      callback_url: opts.callbackUrl,
      metadata: opts.metadata,
    }),
  });

  const json = await res.json();
  if (!json.status) {
    throw new Error(json.message || "Paystack initialization failed");
  }

  return {
    authorizationUrl: json.data.authorization_url as string,
    accessCode: json.data.access_code as string,
    reference: json.data.reference as string,
    demo: false as const,
  };
}

export async function verifyPaystack(reference: string) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return { success: true, amountPesewas: null as number | null, channel: "demo", raw: { demo: true } };
  }

  const res = await fetch(`${PAYSTACK_VERIFY}${reference}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: "no-store",
  });
  const json = await res.json();
  const ok = json.status && json.data?.status === "success";
  return {
    success: Boolean(ok),
    amountPesewas: json.data?.amount ?? null,
    channel: json.data?.channel ?? "paystack",
    raw: json,
  };
}

export async function markPaymentSuccess(reference: string, amountPesewas?: number | null, channel?: string, raw?: unknown) {
  const payment = await db.payment.findUnique({
    where: { reference },
    include: { order: true },
  });
  if (!payment) return null;
  if (payment.status === "SUCCESS") return payment;

  const paid = amountPesewas ?? payment.amountPesewas;

  await db.$transaction([
    db.payment.update({
      where: { id: payment.id },
      data: {
        status: "SUCCESS",
        verifiedAt: new Date(),
        channel: channel ?? payment.channel,
        rawPayload: raw ? JSON.stringify(raw) : payment.rawPayload,
      },
    }),
    db.paymentTransaction.create({
      data: {
        paymentId: payment.id,
        amountPesewas: paid,
        status: "SUCCESS",
        note: "Verified server-side",
      },
    }),
    db.order.update({
      where: { id: payment.orderId },
      data: {
        amountPaidPesewas: { increment: paid },
        amountDuePesewas: Math.max(0, payment.order.amountDuePesewas - paid),
        status: payment.order.amountDuePesewas - paid <= 0 ? "PAID" : "CONFIRMED",
      },
    }),
    db.notification.create({
      data: {
        userId: payment.userId,
        email: payment.order.guestEmail,
        title: "Payment confirmed",
        body: `We received your payment for order ${payment.order.reference}.`,
        type: "payment",
      },
    }),
  ]);

  const order = await db.order.findUnique({ where: { id: payment.orderId } });
  if (order && order.amountDuePesewas <= 0) {
    await db.order.update({
      where: { id: order.id },
      data: { status: "PAID" },
    });
    await db.fulfilmentGroup.updateMany({
      where: { orderId: order.id },
      data: { status: "CONFIRMED" },
    });
  }

  const detailed = await db.payment.findUnique({
    where: { id: payment.id },
    include: {
      order: { include: { items: true, user: true } },
    },
  });
  if (detailed?.order) {
    const customer = orderCustomer(detailed.order);
    const remaining = detailed.order.amountDuePesewas;
    queueMail(async () => {
      await sendMail({
        to: customer.email,
        ...paymentReceiptEmail({
          name: customer.name,
          reference: detailed.order.reference,
          paymentReference: detailed.reference,
          items: detailed.order.items,
          paidPesewas: paid,
          remainingPesewas: remaining,
          channel: detailed.channel,
        }),
      });
      await sendMail({
        to: adminInbox(),
        ...paymentAdminEmail({
          name: customer.name,
          email: customer.email,
          reference: detailed.order.reference,
          orderId: detailed.order.id,
          paidPesewas: paid,
          remainingPesewas: remaining,
        }),
      });
    });
  }

  return detailed;
}
