import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { OrderStatusForm } from "@/components/admin/order-status-form";

export default async function AdminOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await db.order.findUnique({
    where: { id },
    include: { items: true, groups: true, payments: true, user: true, deposits: true },
  });
  if (!order) notFound();
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">{order.reference}</h1>
      <p className="mt-2 text-muted">
        {order.user?.name || order.guestName} · {order.user?.email || order.guestEmail}
      </p>
      <OrderStatusForm id={order.id} status={order.status} />
      <ul className="mt-6 space-y-2 text-sm">
        {order.items.map((i) => (
          <li key={i.id} className="flex justify-between">
            <span>
              {i.name} × {i.quantity}
            </span>
            <span>{formatMoney(i.lineTotalPesewas)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
