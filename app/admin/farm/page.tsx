import Image from "next/image";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { PageHead } from "@/components/admin/ui";

export default async function AdminFarm() {
  const [products, slots] = await Promise.all([
    db.product.findMany({
      where: { channel: "FARM_FRESH" },
      include: { inventory: true, variants: true },
    }),
    db.farmSlot.findMany({ orderBy: { date: "asc" } }),
  ]);
  return (
    <div>
      <PageHead title="Farm Fresh" lede="Independent inventory from the import catalogue. Live and dressed chicken are separate." />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <article key={p.id} className="card p-5">
            <h2 className="font-medium">{p.name}</h2>
            <p className="text-sm text-muted">Head stock {p.inventory?.quantity ?? 0}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {p.variants.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    {v.imageUrl ? (
                      <span className="relative h-10 w-10 overflow-hidden rounded bg-sand">
                        <Image src={v.imageUrl} alt={v.name} fill className="object-cover" sizes="40px" />
                      </span>
                    ) : null}
                    {v.name}
                  </span>
                  <span>
                    {v.stock} {v.unit}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h2 className="display mt-10 text-3xl">Slots</h2>
      <ul className="mt-4 space-y-2">
        {slots.map((s) => (
          <li key={s.id} className="card flex justify-between p-4 text-sm">
            <span>
              {s.label} · {formatDate(s.date)} · {s.kind}
            </span>
            <span>
              {s.booked}/{s.capacity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
