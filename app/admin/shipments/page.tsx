import { db } from "@/lib/db";
import { formatDate, shipmentStatusLabel } from "@/lib/utils";
import { ShipmentStatusForm } from "@/components/admin/shipment-status-form";

const nextStatus = [
  "PRE_ORDER_OPEN",
  "PRE_ORDER_CLOSED",
  "SOURCING",
  "DISPATCHED",
  "IN_TRANSIT",
  "ARRIVED",
  "READY",
  "COMPLETED",
];

export default async function AdminShipments() {
  const shipments = await db.shipment.findMany({ include: { products: true, fulfilmentGroups: true } });
  return (
    <div>
      <h1 className="text-2xl font-bold">Shipments</h1>
      <div className="mt-6 grid gap-4">
        {shipments.map((s) => (
          <article key={s.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{s.reference}</p>
                <h2 className="text-lg font-medium">{s.name}</h2>
                <p className="text-sm text-muted">
                  {s.originCountry} · {s.shippingMethod} · arrives {formatDate(s.estimatedArrival)} ·{" "}
                  {s.products.length} products · {s.fulfilmentGroups.length} order groups
                </p>
              </div>
              <ShipmentStatusForm id={s.id} status={s.status} options={nextStatus} />
            </div>
            <p className="mt-2 text-sm">{shipmentStatusLabel(s.status)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
