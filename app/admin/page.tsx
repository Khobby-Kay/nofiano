import Link from "next/link";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { AdminTable, Kpi, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Dashboard" };

export default async function AdminHome() {
  const [orders, products, requests, payments, shipments, customers] = await Promise.all([
    db.order.findMany({ include: { user: true, items: true }, orderBy: { createdAt: "desc" }, take: 8 }),
    db.product.findMany({ include: { inventory: true } }),
    db.sourcingRequest.findMany({ where: { status: { in: ["NEW", "UNDER_REVIEW", "QUOTED"] } } }),
    db.payment.findMany({ where: { status: "SUCCESS" } }),
    db.shipment.findMany({ orderBy: { estimatedArrival: "asc" }, take: 4 }),
    db.user.count({ where: { role: "CUSTOMER" } }),
  ]);

  const allOrders = await db.order.findMany({ select: { status: true, totalPesewas: true } });
  const sales = payments.reduce((s, p) => s + p.amountPesewas, 0);
  const pending = allOrders.filter((o) => o.status === "PENDING_PAYMENT" || o.status === "PAID").length;
  const outstanding = await db.order.aggregate({ _sum: { amountDuePesewas: true } });
  const lowStock = products.filter((p) => (p.inventory?.quantity ?? 0) <= (p.inventory?.lowStockAt ?? 5));

  return (
    <div>
      <PageHead title="Dashboard" lede="Jumia-style seller center for Nofiano marketplace, Farm Fresh, branding and sourcing." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Captured sales" value={formatMoney(sales)} href="/admin/payments" />
        <Kpi label="Orders to action" value={pending} href="/admin/orders" hint={`${allOrders.length} total`} />
        <Kpi label="Outstanding" value={formatMoney(outstanding._sum.amountDuePesewas ?? 0)} />
        <Kpi label="Customers" value={customers} href="/admin/customers" />
        <Kpi label="Low stock" value={lowStock.length} href="/admin/inventory" />
        <Kpi label="Open sourcing" value={requests.length} href="/admin/requests" />
        <Kpi label="Catalog SKUs" value={products.length} href="/admin/products" />
        <Kpi label="Shipments" value={shipments.length} href="/admin/shipments" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">Latest orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-brand">
              See all
            </Link>
          </div>
          <AdminTable headers={["Order", "Customer", "Status", "Total"]}>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-line hover:bg-sand/60">
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="font-semibold text-brand">
                    {o.reference}
                  </Link>
                  <p className="text-xs text-muted">{o.items.length} items</p>
                </td>
                <td className="px-4 py-3">{o.user?.name || o.guestName || "Guest"}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 font-semibold">{formatMoney(o.totalPesewas)}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted">
                  No orders yet.
                </td>
              </tr>
            )}
          </AdminTable>
        </section>
        <div className="space-y-6">
          <section className="rounded-lg border border-line bg-white p-4 shadow-sm">
            <h2 className="font-bold">Upcoming shipments</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {shipments.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-2">
                  <Link href="/admin/shipments" className="font-medium hover:text-brand">
                    {s.reference}
                  </Link>
                  <StatusBadge status={s.status} />
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-lg border border-line bg-white p-4 shadow-sm">
            <h2 className="font-bold">Low stock</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {lowStock.slice(0, 6).map((p) => (
                <li key={p.id} className="flex justify-between">
                  <Link href={`/admin/products/${p.id}`} className="hover:text-brand">
                    {p.name}
                  </Link>
                  <span className="text-red-700">{p.inventory?.quantity ?? 0}</span>
                </li>
              ))}
              {lowStock.length === 0 && <li className="text-muted">Stock looks healthy.</li>}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
