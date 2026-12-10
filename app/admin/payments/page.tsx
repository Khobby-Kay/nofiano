import { db } from "@/lib/db";
import { formatDate, formatMoney } from "@/lib/utils";

export default async function AdminPayments() {
  const payments = await db.payment.findMany({
    include: { order: true, user: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="text-2xl font-bold">Payments</h1>
      <div className="mt-6 overflow-auto rounded-2xl border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sand text-left">
            <tr>
              <th className="p-3">Reference</th>
              <th>Order</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Provider</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="p-3">{p.reference}</td>
                <td>{p.order.reference}</td>
                <td>{formatMoney(p.amountPesewas)}</td>
                <td>{p.status}</td>
                <td>{p.provider}</td>
                <td>{formatDate(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
