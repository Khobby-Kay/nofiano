import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { BrandingConfigurator } from "@/components/branding-configurator";
import { PRINT_METHODS } from "@/lib/branding";
import { avgRating } from "@/lib/utils";

export const metadata = {
  title: "Branding & print | Shirts, cups, merch",
  description:
    "Order branded t-shirts, polo shirts, hoodies, mugs, tumblers, tote bags and caps. Screen print, DTG, vinyl, embroidery, sublimation and UV print in Ghana.",
};

export default async function BrandingPage() {
  const products = await db.product.findMany({
    where: { category: { slug: "branding" } },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      shipment: true,
      reviews: { select: { rating: true } },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <section className="bg-brand text-white">
        <div className="container-page py-10">
          <p className="text-xs font-bold uppercase tracking-widest">Nofiano Branding</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl md:text-5xl">Branded shirts, cups and equipment.</h1>
          <p className="mt-3 max-w-2xl text-white/90">
            Print your logo on apparel and merch. Pick the item, choose the print type, tell us the artwork —
            we produce and deliver in Ghana.
          </p>
        </div>
      </section>
      <div className="container-page grid gap-6 py-6 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-xl font-bold">Print types</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {PRINT_METHODS.map((m) => (
              <article key={m.id} className="card p-4">
                <h3 className="font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm text-muted">{m.short}</p>
                <p className="mt-2 text-xs text-muted">Minimum order: {m.minQty}</p>
              </article>
            ))}
          </div>
          <h2 className="mt-8 text-xl font-bold">Branding catalogue</h2>
          <div className="product-grid mt-3">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
              />
            ))}
          </div>
        </div>
        <BrandingConfigurator
          products={products.map((p) => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            pricePesewas: p.pricePesewas,
            unit: p.unit,
            availability: p.availability,
            channel: p.channel,
            minOrderQty: p.minOrderQty,
            paymentModel: p.paymentModel,
            depositPercent: p.depositPercent,
            images: p.images,
            specifications: p.specifications,
          }))}
        />
      </div>
    </div>
  );
}
