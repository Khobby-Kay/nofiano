import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatMoney, shipmentStatusLabel } from "@/lib/utils";

export default async function PreOrdersPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const groups = await db.fulfilmentGroup.findMany({
    where: { type: "PRE_ORDER", order: { userId: session.id } },
    include: { order: true, shipment: true, items: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="container-page py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">My pre-orders</h1>
      <div className="mt-6 grid gap-4">
        {groups.map((g) => (
          <article key={g.id} className="card p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{g.order.reference}</p>
            <h2 className="mt-1 text-lg">{g.shipment?.name ?? "Shipment"}</h2>
            <p className="text-sm text-muted">
              {g.shipment ? shipmentStatusLabel(g.shipment.status) : g.status} · Arrival{" "}
              {g.shipment?.arrivalWindow}
            </p>
            <p className="mt-3 text-sm">
              Paid {formatMoney(g.order.amountPaidPesewas)} · Balance {formatMoney(g.order.amountDuePesewas)}
            </p>
          </article>
        ))}
        {groups.length === 0 && <p className="text-muted">No pre-orders yet.</p>}
      </div>
    </div>
  );
}
