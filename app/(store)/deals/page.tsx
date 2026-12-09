import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { avgRating } from "@/lib/utils";

export const metadata = {
  title: "Top deals",
  description: "Featured Nofiano deals across the marketplace, pre-order and Farm Fresh.",
};

export default async function DealsPage() {
  const products = await db.product.findMany({
    where: { OR: [{ featured: true }, { compareAtPesewas: { not: null } }] },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      shipment: true,
      reviews: { select: { rating: true } },
    },
  });

  return (
    <div className="container-page py-4 md:py-6">
      <h1 className="text-2xl font-extrabold">Top deals</h1>
      <p className="mt-1 text-sm text-muted">Hand-picked marketplace, branding, farm and pre-order offers.</p>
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
