import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { AdminTable, PageHead } from "@/components/admin/ui";

export const metadata = { title: "Customers" };

export default async function AdminCustomers() {
  const customers = await db.user.findMany({
    where: { role: "CUSTOMER" },
    include: { orders: { select: { totalPesewas: true } }, _count: { select: { orders: true, requests: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageHead title="Customers" lede="Shoppers, Farm Fresh buyers and sourcing clients." />
      <AdminTable headers={["Customer", "Contact", "Orders", "Spend"]}>
        {customers.map((c) => (
          <tr key={c.id} className="border-t border-line">
            <td className="px-4 py-3 font-semibold">{c.name}</td>
            <td className="px-4 py-3 text-sm">
              {c.email}
              {c.phone ? <span className="block text-xs text-muted">{c.phone}</span> : null}
            </td>
            <td className="px-4 py-3">
              {c._count.orders}
              {c._count.requests ? <span className="text-xs text-muted"> · {c._count.requests} requests</span> : null}
            </td>
            <td className="px-4 py-3">{formatMoney(c.orders.reduce((s, o) => s + o.totalPesewas, 0))}</td>
          </tr>
        ))}
      </AdminTable>
      {customers.length === 0 && <p className="mt-6 text-sm text-muted">No customers yet.</p>}
    </div>
  );
}
