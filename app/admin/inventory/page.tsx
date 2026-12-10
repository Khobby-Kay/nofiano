import Link from "next/link";
import { db } from "@/lib/db";
import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Inventory" };

export default async function AdminInventory() {
  const products = await db.product.findMany({
    include: { inventory: true, variants: true, category: true },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <PageHead title="Inventory" lede="Head stock and variant stock. Farm Fresh is independent of import shipments." />
      <AdminTable headers={["Product", "Channel", "Head stock", "Variants", "Status"]}>
        {products.map((p) => {
          const qty = p.inventory?.quantity ?? 0;
          const low = qty <= (p.inventory?.lowStockAt ?? 5);
          return (
            <tr key={p.id} className="border-t border-line">
              <td className="px-4 py-3">
                <Link href={`/admin/products/${p.id}`} className="font-semibold hover:text-brand">
                  {p.name}
                </Link>
                <p className="text-xs text-muted">{p.category.name}</p>
              </td>
              <td className="px-4 py-3 text-xs">{p.channel.replaceAll("_", " ")}</td>
              <td className={`px-4 py-3 font-semibold ${low ? "text-red-700" : ""}`}>{qty}</td>
              <td className="px-4 py-3 text-sm">
                {p.variants.length
                  ? p.variants.map((v) => (
                      <span key={v.id} className="mr-2 inline-block text-xs">
                        {v.name} ({v.stock})
                      </span>
                    ))
                  : "—"}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={low ? "LOW_STOCK" : p.availability} />
              </td>
            </tr>
          );
        })}
      </AdminTable>
    </div>
  );
}
