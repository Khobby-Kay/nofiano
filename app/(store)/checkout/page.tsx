import { db } from "@/lib/db";
import { CheckoutForm } from "@/components/checkout-form";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const [zones, pickups, slots, session] = await Promise.all([
    db.deliveryZone.findMany({ where: { active: true } }),
    db.pickupLocation.findMany({ where: { active: true } }),
    db.farmSlot.findMany({ where: { active: true }, orderBy: { date: "asc" } }),
    getSession(),
  ]);
  const user = session
    ? await db.user.findUnique({
        where: { id: session.id },
        include: { addresses: true },
      })
    : null;

  return (
    <div className="container-page py-4 md:py-10">
      <h1 className="text-xl font-extrabold md:text-2xl">Checkout</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Guest checkout is available. Ready-stock, pre-order and Farm Fresh items stay on one parent
        order, with separate fulfilment groups.
      </p>
      <CheckoutForm
        zones={zones}
        pickups={pickups}
        slots={slots.map((s) => ({ ...s, date: s.date.toISOString() }))}
        user={
          user
            ? {
                name: user.name,
                email: user.email,
                phone: user.phone,
                addresses: user.addresses,
              }
            : null
        }
      />
    </div>
  );
}
