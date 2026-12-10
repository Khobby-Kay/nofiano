import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Shipping" };

export default async function AdminShipping() {
  const [zones, pickups] = await Promise.all([
    db.deliveryZone.findMany({ orderBy: { feePesewas: "asc" } }),
    db.pickupLocation.findMany({ orderBy: { name: "asc" } }),
  ]);
  return (
    <div className="space-y-8">
      <PageHead title="Shipping" lede="Delivery zones and pickup points." />
      <AdminTable headers={["Zone", "Fee", "Type", "Status"]}>
        {zones.map((z) => (
          <tr key={z.id} className="border-t border-line">
            <td className="px-4 py-3 font-semibold">{z.name}</td>
            <td className="px-4 py-3">{formatMoney(z.feePesewas)}</td>
            <td className="px-4 py-3 text-sm">{z.nationwide ? "Nationwide" : "Local"}</td>
            <td className="px-4 py-3">
              <StatusBadge status={z.active ? "ACTIVE" : "INACTIVE"} />
            </td>
          </tr>
        ))}
      </AdminTable>
      <h2 className="text-lg font-semibold">Pickup locations</h2>
      <AdminTable headers={["Name", "Address", "Hours", "Status"]}>
        {pickups.map((p) => (
          <tr key={p.id} className="border-t border-line">
            <td className="px-4 py-3 font-semibold">{p.name}</td>
            <td className="px-4 py-3 text-sm">
              {p.address}, {p.city}
            </td>
            <td className="px-4 py-3 text-sm">{p.hours}</td>
            <td className="px-4 py-3">
              <StatusBadge status={p.active ? "ACTIVE" : "INACTIVE"} />
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
