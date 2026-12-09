import Link from "next/link";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";

export default async function AdminProducts() {
  const products = await db.product.findMany({
    include: { category: true, inventory: true },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="display text-4xl">Products</h1>
        <Link href="/admin/products/new" className="btn btn-primary">
          Add product
        </Link>
      </div>
      <div className="mt-6 overflow-auto rounded-2xl border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sand text-left">
            <tr>
              <th className="p-3">Name</th>
              <th>Channel</th>
              <th>Availability</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="p-3">
                  <Link href={`/admin/products/${p.id}`}>{p.name}</Link>
                </td>
                <td>{p.channel}</td>
                <td>{p.availability}</td>
                <td>{formatMoney(p.pricePesewas)}</td>
                <td>{p.inventory?.quantity ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
