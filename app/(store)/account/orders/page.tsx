import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate, formatMoney } from "@/lib/utils";

export default async function OrdersPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const orders = await db.order.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="container-page py-5 md:py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">My orders</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="bg-sand text-left">
            <tr>
              <th className="p-3">Reference</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-line">
                <td className="p-3">
                  <Link href={`/account/orders/${o.reference}`}>{o.reference}</Link>
                </td>
                <td>{formatDate(o.createdAt)}</td>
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
