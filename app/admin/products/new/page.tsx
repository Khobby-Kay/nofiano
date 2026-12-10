import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";
import { PageHead } from "@/components/admin/ui";

export default async function NewProductPage() {
  const [categories, shipments] = await Promise.all([
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.shipment.findMany(),
  ]);
  return (
    <div>
      <PageHead title="Create Product" lede="Add a catalogue item for the Nofiano store." />
      <div className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm sm:p-7">
        <ProductForm categories={categories} shipments={shipments} />
      </div>
    </div>
  );
}
