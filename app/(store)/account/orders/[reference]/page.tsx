import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatMoney, shipmentStatusLabel } from "@/lib/utils";

export default async function OrderDetailPage({ params }: { params: Promise<{ reference: string }> }) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { reference } = await params;
  const order = await db.order.findUnique({
    where: { reference },
    include: {
      items: true,
      groups: { include: { shipment: true } },
      payments: true,
      deposits: true,
    },
  });
  if (!order || order.userId !== session.id) notFound();

  return (
    <div className="container-page py-10">
      <h1 className="text-2xl font-extrabold break-all md:text-4xl">{order.reference}</h1>
      <p className="mt-2 text-muted">
        {order.status} · Paid {formatMoney(order.amountPaidPesewas)} · Due {formatMoney(order.amountDuePesewas)}
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {order.groups.map((g) => (
          <section key={g.id} className="card p-5">
            <h2 className="font-medium">{g.type.replaceAll("_", " ")}</h2>
            <p className="text-sm text-muted">
              {g.status}
              {g.shipment ? ` · ${g.shipment.reference} · ${shipmentStatusLabel(g.shipment.status)}` : ""}
              {g.slotLabel ? ` · ${g.slotLabel}` : ""}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {order.items
                .filter((i) => i.groupId === g.id)
                .map((i) => (
                  <li key={i.id} className="flex justify-between">
                    <span>
                      {i.name} × {i.quantity}
                    </span>
                    <span>{formatMoney(i.lineTotalPesewas)}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
