import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const [orders, products, requests, payments, shipments] = await Promise.all([
    db.order.findMany({ orderBy: { createdAt: "desc" } }),
    db.product.findMany({ include: { inventory: true } }),
    db.sourcingRequest.findMany(),
    db.payment.findMany({ where: { status: "SUCCESS" } }),
    db.shipment.findMany({ orderBy: { estimatedArrival: "asc" } }),
  ]);

  const sales = payments.reduce((s, p) => s + p.amountPesewas, 0);
  const pending = orders.filter((o) => o.status === "PENDING_PAYMENT").length;
  const outstanding = orders.reduce((s, o) => s + o.amountDuePesewas, 0);
  const lowStock = products.filter((p) => (p.inventory?.quantity ?? 0) <= (p.inventory?.lowStockAt ?? 5));
  const quoted = requests.filter((r) => r.status === "QUOTED" || r.status === "NEW");

  const stats = [
    ["Total captured", formatMoney(sales)],
    ["Orders", String(orders.length)],
    ["Pending payment", String(pending)],
    ["Outstanding balances", formatMoney(outstanding)],
    ["Active sourcing", String(requests.filter((r) => r.status !== "DELIVERED").length)],
    ["Low stock", String(lowStock.length)],
  ];

  return (
    <div>
      <h1 className="display text-4xl">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
            <p className="display mt-2 text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-medium">Upcoming shipments</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {shipments.map((s) => (
              <li key={s.id} className="flex justify-between">
                <span>{s.reference}</span>
                <span className="text-muted">{s.status.replaceAll("_", " ")}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="font-medium">Open sourcing requests</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quoted.slice(0, 8).map((r) => (
              <li key={r.id} className="flex justify-between">
                <span>{r.productName}</span>
                <span>{r.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
