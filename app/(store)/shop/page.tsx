import { Suspense } from "react";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { ShopFilters } from "@/components/shop-filters";
import { avgRating } from "@/lib/utils";
import type { Prisma, Availability, Channel } from "@prisma/client";

type Search = {
  q?: string;
  category?: string;
  availability?: string;
  channel?: string;
  min?: string;
  max?: string;
  shipment?: string;
};

export const metadata = { title: "Shop" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const where: Prisma.ProductWhereInput = {};
  if (sp.q) {
    where.OR = [
      { name: { contains: sp.q } },
      { description: { contains: sp.q } },
      { brand: { contains: sp.q } },
      { category: { name: { contains: sp.q } } },
    ];
  }
  if (sp.category) where.category = { slug: sp.category };
  if (sp.availability) where.availability = sp.availability as Availability;
  if (sp.channel) where.channel = sp.channel as Channel;
  if (sp.shipment) where.shipment = { reference: sp.shipment };
  if (sp.min || sp.max) {
    where.pricePesewas = {};
    if (sp.min) where.pricePesewas.gte = Math.round(Number(sp.min) * 100);
    if (sp.max) where.pricePesewas.lte = Math.round(Number(sp.max) * 100);
  }

  const [products, categories, shipments, currentCat] = await Promise.all([
    db.product.findMany({
      where,
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.category.findMany({ where: { parentId: null }, orderBy: { sortOrder: "asc" } }),
    db.shipment.findMany({ orderBy: { createdAt: "desc" } }),
    sp.category ? db.category.findUnique({ where: { slug: sp.category } }) : Promise.resolve(null),
  ]);

  return (
    <div className="container-page py-4 md:py-6">
      <p className="text-xs text-muted">
        Home / {currentCat?.name || (sp.q ? `Search “${sp.q}”` : "All categories")}
      </p>
      <h1 className="mt-1 text-xl font-extrabold md:text-2xl">{currentCat?.name || "All products"}</h1>
      <div className="mt-4 grid gap-4 lg:grid-cols-[220px_1fr]">
        <details className="card lg:hidden">
          <summary className="cursor-pointer px-4 py-3 text-sm font-bold">Filters</summary>
          <div className="border-t border-line p-4">
            <Suspense>
              <ShopFilters categories={categories} shipments={shipments} />
            </Suspense>
          </div>
        </details>
        <div className="card hidden p-4 lg:block">
          <Suspense>
            <ShopFilters categories={categories} shipments={shipments} />
          </Suspense>
        </div>
        <div>
          <p className="mb-3 text-sm text-muted">{products.length} products found</p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
