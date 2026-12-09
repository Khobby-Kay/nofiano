import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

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
      <h1 className="display text-4xl">Farm Fresh</h1>
      <p className="mt-2 text-muted">Independent inventory from the import catalogue. Live and dressed chicken are separate.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <article key={p.id} className="card p-5">
            <h2 className="font-medium">{p.name}</h2>
            <p className="text-sm text-muted">Head stock {p.inventory?.quantity ?? 0}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {p.variants.map((v) => (
                <li key={v.id} className="flex justify-between">
                  <span>{v.name}</span>
                  <span>{v.stock} {v.unit}</span>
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
