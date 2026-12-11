import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { appUrl } from "@/lib/app-url";
import { lineDue, type CartItem } from "@/lib/cart";
import { initializePaystack } from "@/lib/payments";
import { adminInbox, orderCustomer, queueMail, sendMail } from "@/lib/email";
import { newOrderAdminEmail, orderPlacedCustomerEmail } from "@/lib/email-templates";
import { orderReference, paymentReference } from "@/lib/utils";
import type { Channel, DeliveryMethod, FulfilmentType } from "@prisma/client";

const schema = z.object({
  items: z.array(z.any()),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  line1: z.string().optional(),
  city: z.string().optional(),
  region: z.string().optional(),
  method: z.enum(["LOCAL_DELIVERY", "PICKUP", "NATIONWIDE"]),
  zoneId: z.string().optional(),
  pickupId: z.string().optional(),
  slotId: z.string().nullable().optional(),
  coupon: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const body = schema.parse(await req.json());
  const items = body.items as CartItem[];
  if (!items.length) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });

  const session = await getSession();
  const zone = body.zoneId ? await db.deliveryZone.findUnique({ where: { id: body.zoneId } }) : null;
  const pickup = body.pickupId ? await db.pickupLocation.findUnique({ where: { id: body.pickupId } }) : null;
  const slot = body.slotId ? await db.farmSlot.findUnique({ where: { id: body.slotId } }) : null;

  let discount = 0;
  if (body.coupon) {
    const coupon = await db.coupon.findUnique({ where: { code: body.coupon } });
    if (coupon?.active) {
      const readySub = items
        .filter((i) => i.channel === "MARKETPLACE")
        .reduce((s, i) => s + i.unitPricePesewas * i.quantity, 0);
      if (readySub >= coupon.minSpendPesewas) {
        discount = coupon.percentOff
          ? Math.round((readySub * coupon.percentOff) / 100)
          : coupon.amountPesewas ?? 0;
      }
    }
  }

  const subtotal = items.reduce((s, i) => s + i.unitPricePesewas * i.quantity, 0);
  const dueNow = items.reduce((s, i) => s + lineDue(i), 0);
  const shipping = body.method === "PICKUP" ? 0 : zone?.feePesewas ?? 0;
  const payable = Math.max(0, dueNow + shipping - discount);
  const total = subtotal + shipping - discount;

  const deliverySnapshot = JSON.stringify({
    method: body.method,
    zone: zone?.name,
    pickup: pickup?.name,
    slot: slot?.label,
    address: { line1: body.line1, city: body.city, region: body.region },
  });

  const couponRow = body.coupon ? await db.coupon.findUnique({ where: { code: body.coupon } }) : null;
  const reference = orderReference();
  const payRef = paymentReference();

  const order = await db.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        reference,
        userId: session?.id,
        guestEmail: session ? null : body.email,
        guestName: session ? null : body.name,
        guestPhone: session ? null : body.phone,
        deliverySnapshot,
        status: "PENDING_PAYMENT",
        subtotalPesewas: subtotal,
        discountPesewas: discount,
        shippingPesewas: shipping,
        totalPesewas: total,
        amountDuePesewas: payable,
        couponId: couponRow?.id,
        notes: body.notes,
      },
    });

    const buckets = new Map<string, CartItem[]>();
    for (const item of items) {
      const key =
        item.channel === "PRE_ORDER"
          ? `PRE:${item.shipmentId ?? "none"}`
          : item.channel === "FARM_FRESH"
            ? "FARM"
            : "READY";
      buckets.set(key, [...(buckets.get(key) ?? []), item]);
    }

    for (const [key, groupItems] of buckets) {
      const type: FulfilmentType = key.startsWith("PRE")
        ? "PRE_ORDER"
        : key === "FARM"
          ? "FARM_FRESH"
          : "READY_STOCK";
      const method: DeliveryMethod = body.method;
      const group = await tx.fulfilmentGroup.create({
        data: {
          orderId: created.id,
          type,
          shipmentId: type === "PRE_ORDER" ? groupItems[0]?.shipmentId : null,
          deliveryMethod: method,
          scheduledDate: type === "FARM_FRESH" ? slot?.date : null,
          slotLabel: type === "FARM_FRESH" ? slot?.label : null,
        },
      });
      for (const item of groupItems) {
        await tx.orderItem.create({
          data: {
            orderId: created.id,
            groupId: group.id,
            productId: item.productId,
            variantId: item.variantId,
            name: item.name,
            variantName: [item.variantName, item.note].filter(Boolean).join(" · ") || null,
            quantity: item.quantity,
            unit: item.unit,
            unitPricePesewas: item.unitPricePesewas,
            lineTotalPesewas: item.unitPricePesewas * item.quantity,
            depositDuePesewas: lineDue(item),
            channel: item.channel as Channel,
          },
        });
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: item.quantity } },
          });
        }
        await tx.inventory.updateMany({
          where: { productId: item.productId },
          data: { quantity: { decrement: item.quantity } },
        });
      }
    }

    if (items.some((i) => i.paymentModel !== "FULL")) {
      await tx.preOrderDeposit.create({
        data: {
          orderId: created.id,
          depositPesewas: dueNow,
          balancePesewas: subtotal - dueNow,
        },
      });
    }

    await tx.payment.create({
      data: {
        orderId: created.id,
        userId: session?.id,
        provider: process.env.PAYSTACK_SECRET_KEY ? "paystack" : "demo",
        reference: payRef,
        amountPesewas: payable,
        status: "INITIATED",
      },
    });

    await tx.notification.create({
      data: {
        userId: session?.id,
        email: body.email,
        title: "Order received",
        body: `Order ${reference} has been created. Complete payment to confirm.`,
        type: "order",
      },
    });

    if (slot && items.some((i) => i.channel === "FARM_FRESH")) {
      await tx.farmSlot.update({
        where: { id: slot.id },
        data: { booked: { increment: 1 } },
      });
    }

    return created;
  });

  const origin = appUrl();
  const pay = await initializePaystack({
    email: body.email,
    amountPesewas: payable,
    reference: payRef,
    callbackUrl: `${origin}/checkout/complete`,
    metadata: { orderId: order.id, orderReference: order.reference },
  });

  const full = await db.order.findUnique({
    where: { id: order.id },
    include: { items: true, user: true },
  });
  if (full) {
    const customer = orderCustomer(full);
    const payload = {
      name: customer.name,
      email: customer.email || body.email,
      phone: customer.phone || body.phone,
      reference: full.reference,
      orderId: full.id,
      items: full.items,
      payablePesewas: payable,
      totalPesewas: full.totalPesewas,
    };
    queueMail(async () => {
      await sendMail({ to: payload.email, ...orderPlacedCustomerEmail(payload) });
      await sendMail({ to: adminInbox(), ...newOrderAdminEmail(payload) });
    });
  }

  return NextResponse.json({
    orderReference: order.reference,
    authorizationUrl: pay.authorizationUrl,
  });
}
