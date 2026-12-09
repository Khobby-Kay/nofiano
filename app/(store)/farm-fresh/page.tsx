import Link from "next/link";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { avgRating, formatDate } from "@/lib/utils";

export const metadata = {
  title: "Farm Fresh products in Ghana",
  description:
    "Order fresh chicken, vegetables, fruits and eggs from Nofiano Farm Fresh with scheduled delivery or farm collection.",
};

export default async function FarmFreshPage() {
  const [categories, products, slots] = await Promise.all([
    db.category.findMany({ where: { channel: "FARM_FRESH" }, orderBy: { sortOrder: "asc" } }),
    db.product.findMany({
      where: { channel: "FARM_FRESH" },
      include: {
        images: { take: 1 },
        shipment: true,
        category: true,
        reviews: { select: { rating: true } },
      },
    }),
    db.farmSlot.findMany({ where: { active: true }, orderBy: { date: "asc" } }),
  ]);

  return (
    <div>
      <section className="bg-farm text-white">
        <div className="container-page py-6 md:py-10">
          <p className="text-xs font-bold uppercase tracking-widest">Farm Fresh · like a grocery aisle, from the farm</p>
          <h1 className="mt-2 text-4xl font-extrabold">Chicken, fruits and vegetables on a real schedule.</h1>
          <p className="mt-3 max-w-xl text-white/85">
            Independent stock from import shipments. Wednesday or Friday delivery, or Saturday farm collection.
          </p>
        </div>
      </section>
      <div className="container-page py-6">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.id} href={`/shop?category=${c.slug}`} className="card p-4 text-center font-semibold hover:text-brand">
              {c.name}
            </Link>
          ))}
        </div>
        <div className="product-grid mt-4">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
            />
          ))}
        </div>
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="card p-5">
            <h3 className="font-bold">How ordering works</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
              <li>Choose produce and units (kg, crate, bird, bunch).</li>
              <li>Pay in full at checkout.</li>
              <li>Pick a delivery day or farm collection slot.</li>
              <li>We prepare against that day&apos;s inventory cap.</li>
            </ol>
          </div>
          <div className="card p-5">
            <h3 className="font-bold">Upcoming slots</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {slots.map((s) => (
                <li key={s.id} className="flex justify-between border-b border-line pb-2">
                  <span>
                    {s.label} · {formatDate(s.date)}
                  </span>
                  <span className="text-muted">
                    {s.booked}/{s.capacity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
