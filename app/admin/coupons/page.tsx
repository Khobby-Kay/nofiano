import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Coupons" };

export default async function AdminCoupons() {
  const coupons = await db.coupon.findMany({ include: { _count: { select: { orders: true } } }, orderBy: { code: "asc" } });
  return (
    <div>
      <PageHead title="Coupons" lede="Discount codes used at checkout." />
      <AdminTable headers={["Code", "Offer", "Min spend", "Used", "Status"]}>
        {coupons.map((c) => (
          <tr key={c.id} className="border-t border-line">
            <td className="px-4 py-3 font-bold">{c.code}</td>
            <td className="px-4 py-3">
              {c.percentOff ? `${c.percentOff}% off` : c.amountPesewas ? formatMoney(c.amountPesewas) : "—"}
              <p className="text-xs text-muted">{c.description}</p>
            </td>
            <td className="px-4 py-3">{formatMoney(c.minSpendPesewas)}</td>
            <td className="px-4 py-3">{c._count.orders}</td>
            <td className="px-4 py-3">
              <StatusBadge status={c.active ? "ACTIVE" : "INACTIVE"} />
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
