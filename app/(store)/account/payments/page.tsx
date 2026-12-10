import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate, formatMoney } from "@/lib/utils";

export default async function PaymentsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const payments = await db.payment.findMany({
    where: { userId: session.id },
    include: { order: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="container-page py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">Payment history</h1>
      <ul className="mt-6 space-y-3">
        {payments.map((p) => (
          <li key={p.id} className="card flex justify-between p-4 text-sm">
            <span>
              {p.reference} · {p.order.reference}
            </span>
            <span>
              {formatMoney(p.amountPesewas)} · {p.status} · {formatDate(p.createdAt)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
