import Link from "next/link";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";

export default async function AdminOrders({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const orders = await db.order.findMany({
    where: status ? { status: status as never } : undefined,
    include: { user: true, items: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="display text-4xl">Orders</h1>
      <div className="mt-6 overflow-auto rounded-2xl border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sand text-left">
            <tr>
              <th className="p-3">Reference</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-line">
                <td className="p-3">
                  <Link href={`/admin/orders/${o.id}`}>{o.reference}</Link>
                </td>
                <td>{o.user?.name || o.guestName}</td>
                <td>{o.status}</td>
                <td>{formatMoney(o.totalPesewas)}</td>
                <td>{formatMoney(o.amountDuePesewas)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
