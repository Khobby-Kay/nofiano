import Image from "next/image";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "POS" };

export default async function AdminPos() {
  const products = await db.product.findMany({
    include: { images: { take: 1 }, inventory: true, variants: true },
    orderBy: { name: "asc" },
    take: 24,
  });
  return (
    <div>
      <PageHead title="Pos" lede="Quick catalogue lookup for in-store selling." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((p) => (
          <article key={p.id} className="rounded-2xl border border-[#eef0f2] bg-white p-3 shadow-sm">
            <div className="relative mb-3 h-32 overflow-hidden rounded-xl bg-[#f7f8f9]">
              {p.images[0] ? <Image src={p.images[0].url} alt="" fill className="object-cover" sizes="240px" /> : null}
            </div>
            <h2 className="text-sm font-semibold text-[#2b2f33]">{p.name}</h2>
            <p className="mt-1 text-sm text-[#6b7280]">
              {p.variants.length ? `${p.variants.length} variants` : formatMoney(p.pricePesewas)}
            </p>
            <p className="mt-1 text-xs text-[#9aa0a6]">Stock {p.inventory?.quantity ?? 0}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
