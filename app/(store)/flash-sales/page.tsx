import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { FlashCountdown } from "@/components/flash-countdown";
import { avgRating } from "@/lib/utils";

export const metadata = {
  title: "Flash Sales",
  description: "Limited-time deals on Nofiano. Shop phones, home, fashion and more at reduced prices.",
};

export default async function FlashSalesPage() {
  const end = new Date();
  end.setHours(23, 59, 59, 0);
  const products = await db.product.findMany({
    where: { compareAtPesewas: { not: null } },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      shipment: true,
      reviews: { select: { rating: true } },
    },
    orderBy: { pricePesewas: "asc" },
  });

  return (
    <div className="container-page py-4 md:py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded bg-brand px-4 py-4 text-white">
        <div>
          <h1 className="text-2xl font-extrabold uppercase">Flash Sales</h1>
          <p className="text-sm text-white/80">Prices reset at midnight. Stock is limited.</p>
        </div>
        <FlashCountdown endIso={end.toISOString()} />
      </div>
      <div className="product-grid mt-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
          />
        ))}
      </div>
    </div>
  );
}
