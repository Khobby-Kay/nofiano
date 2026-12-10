import { db } from "@/lib/db";
import { PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Categories" };

export default async function AdminCategories() {
  const categories = await db.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: [{ channel: "asc" }, { sortOrder: "asc" }],
  });
  return (
    <div>
      <PageHead title="Categories" lede="Marketplace, Farm Fresh and branding collections." />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => (
          <article key={c.id} className="rounded-lg border border-line bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold">{c.name}</h2>
              <StatusBadge status={c.channel} />
            </div>
            <p className="mt-2 text-sm text-muted">{c._count.products} products</p>
            <p className="mt-1 text-xs text-muted">/{c.slug}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
