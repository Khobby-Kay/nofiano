import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductDesk } from "@/components/product-desk";
import { avgRating } from "@/lib/utils";

export const metadata = { title: "Product" };

export default async function AdminProductView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      variants: true,
      shipment: true,
      category: true,
      reviews: { include: { user: true }, orderBy: { createdAt: "desc" } },
      inventory: true,
    },
  });
  if (!product) notFound();

  return (
    <ProductDesk
      mode="admin"
      product={{
        id: product.id,
        slug: product.slug,
        name: product.name,
        sku: product.sku,
        description: product.description,
        specifications: product.specifications,
        brand: product.brand,
        pricePesewas: product.pricePesewas,
        compareAtPesewas: product.compareAtPesewas,
        unit: product.unit,
        availability: product.availability,
        channel: product.channel,
        minOrderQty: product.minOrderQty,
        paymentModel: product.paymentModel,
        depositPercent: product.depositPercent,
        estimatedArrival: product.estimatedArrival,
        category: { name: product.category.name, slug: product.category.slug },
        inventoryQty: product.inventory?.quantity ?? 0,
        images: product.images,
        variants: product.variants,
        reviews: product.reviews.map((r) => ({
          id: r.id,
          rating: r.rating,
          title: r.title,
          body: r.body,
          createdAt: r.createdAt.toISOString(),
          userName: r.user.name,
        })),
        shipment: product.shipment,
        rating: avgRating(product.reviews),
      }}
    />
  );
}
