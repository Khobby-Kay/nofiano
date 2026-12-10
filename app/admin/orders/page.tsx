import Link from "next/link";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Orders" };

const tabs = [
  ["All", ""],
  ["Pending payment", "PENDING_PAYMENT"],
  ["Paid", "PAID"],
  ["Preparing", "PREPARING"],
  ["Out for delivery", "OUT_FOR_DELIVERY"],
  ["Delivered", "DELIVERED"],
];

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
      <PageHead title="Orders" lede="Manage marketplace, Farm Fresh, branding and pre-order fulfilment." />
      <div className="mb-4 flex flex-wrap gap-1 rounded-lg bg-white p-1 shadow-sm">
        {tabs.map(([label, value]) => (
          <Link
            key={label}
            href={value ? `/admin/orders?status=${value}` : "/admin/orders"}
            className={`rounded-md px-3 py-2 text-sm ${(!status && !value) || status === value ? "bg-brand font-semibold text-white" : "text-ink hover:bg-sand"}`}
          >
            {label}
          </Link>
        ))}
      </div>
      <AdminTable headers={["Reference", "Customer", "Items", "Status", "Total", "Due"]}>
        {orders.map((o) => (
          <tr key={o.id} className="border-t border-line hover:bg-sand/60">
            <td className="px-4 py-3">
              <Link href={`/admin/orders/${o.id}`} className="font-semibold text-brand">
                {o.reference}
              </Link>
            </td>
            <td className="px-4 py-3">{o.user?.name || o.guestName || "Guest"}</td>
            <td className="px-4 py-3">{o.items.length}</td>
            <td className="px-4 py-3">
              <StatusBadge status={o.status} />
            </td>
            <td className="px-4 py-3 font-semibold">{formatMoney(o.totalPesewas)}</td>
            <td className="px-4 py-3">{formatMoney(o.amountDuePesewas)}</td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
