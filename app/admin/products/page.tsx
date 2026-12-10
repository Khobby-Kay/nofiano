import { db } from "@/lib/db";
import { ProductTable } from "@/components/admin/product-table";
import { avgRating } from "@/lib/utils";

export const metadata = { title: "Products" };

export default async function AdminProducts() {
  const products = await db.product.findMany({
    include: {
      category: true,
      inventory: true,
      images: { take: 1 },
      variants: true,
      reviews: { select: { rating: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <ProductTable
      rows={products.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        category: p.category.name,
        pricePesewas: p.pricePesewas,
        quantity: p.inventory?.quantity ?? 0,
        variantCount: p.variants.length,
        availability: p.availability,
        createdAt: p.createdAt.toISOString(),
        image: p.images[0]?.url,
        rating: avgRating(p.reviews),
      }))}
    />
  );
}
