import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export default async function NewProductPage() {
  const [categories, shipments] = await Promise.all([
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.shipment.findMany(),
  ]);
  return (
    <div>
      <h1 className="display text-4xl">New product</h1>
      <ProductForm categories={categories} shipments={shipments} />
    </div>
  );
}
