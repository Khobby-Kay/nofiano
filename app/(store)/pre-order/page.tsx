import Link from "next/link";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { formatDate, shipmentStatusLabel } from "@/lib/utils";

export const metadata = {
  title: "Pre-order products in Ghana",
  description:
    "Reserve internationally sourced products before they arrive in Ghana. Shipment-based pre-orders with clear arrival windows.",
};

export default async function PreOrderPage() {
  const shipments = await db.shipment.findMany({
    include: {
      products: { include: { images: { take: 1 }, shipment: true } },
    },
    orderBy: { estimatedArrival: "asc" },
  });

  return (
    <div className="container-page py-4 md:py-6">
      <div className="rounded bg-white p-4 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">International sourcing</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Pre-order the next shipment</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Products sit on named batches — not vague “arriving someday” labels. Reserve now, track the
          container, pay the balance when it lands.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/policies/pre-order" className="btn btn-ghost">
            Pre-order terms
          </Link>
          <Link href="/request" className="btn btn-primary">
            Need something else?
          </Link>
        </div>
      </div>
      <div className="mt-4 space-y-6">
        {shipments.map((s) => (
          <section key={s.id} className="rounded bg-white p-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-brand">{s.reference}</p>
                <h2 className="text-xl font-bold">{s.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {s.originCountry} · {s.shippingMethod} · {shipmentStatusLabel(s.status)} · Closes{" "}
                  {formatDate(s.closesAt)} · Arrival {s.arrivalWindow}
                </p>
              </div>
            </div>
            <div className="product-grid mt-4">
              {s.products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
