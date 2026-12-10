import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";
import { PageHead } from "@/components/admin/ui";
import Link from "next/link";

export const metadata = { title: "Edit product" };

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
      <PageHead
        title="Edit Product"
        lede={product.name}
        action={
          <Link href={`/admin/products/${product.id}`} className="text-sm font-semibold text-brand">
            Back to product
          </Link>
        }
      />
      <div className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm sm:p-7">
        <ProductForm product={product} categories={categories} shipments={shipments} />
      </div>
    </div>
  );
}
