import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, shipments] = await Promise.all([
    db.product.findUnique({ where: { id }, include: { images: true, inventory: true } }),
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.shipment.findMany(),
  ]);
  if (!product) notFound();
  return (
    <div>
      <h1 className="display text-4xl">Edit product</h1>
      <ProductForm product={product} categories={categories} shipments={shipments} />
    </div>
  );
}
