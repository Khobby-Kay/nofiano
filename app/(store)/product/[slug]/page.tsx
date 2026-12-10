import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { ProductDesk } from "@/components/product-desk";
import { RecentlyViewedTracker } from "@/components/recently-viewed";
import { avgRating, formatDate, shipmentStatusLabel } from "@/lib/utils";
import { site } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({ where: { slug } });
  if (!product) return { title: "Product" };
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.description.slice(0, 160),
    openGraph: { title: product.name, description: product.description.slice(0, 160) },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await db.product.findUnique({
    where: { slug },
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

  const related = await db.product.findMany({
    where: { categoryId: product.categoryId, id: { not: product.id } },
    include: {
      images: { take: 1 },
      shipment: true,
      reviews: { select: { rating: true } },
    },
    take: 6,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => i.url),
    brand: product.brand,
    offers: {
      "@type": "Offer",
      priceCurrency: "GHS",
      price: (product.pricePesewas / 100).toFixed(2),
      availability:
        product.availability === "AVAILABLE" ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      url: `${site.url}/product/${product.slug}`,
    },
  };

  const notes = (
    <>
      {product.channel === "PRE_ORDER" && product.shipment ? (
        <div className="mt-4 space-y-1 rounded-xl bg-[#f7f8f9] p-4 text-sm text-[#6b7280]">
          <p>Estimated arrival: {product.estimatedArrival}</p>
          <p>Pre-order closes: {product.preOrderClosesAt ? formatDate(product.preOrderClosesAt) : "Open"}</p>
          <p>Shipment status: {shipmentStatusLabel(product.shipment.status)}</p>
          {product.paymentModel !== "FULL" ? <p>Pay {product.depositPercent}% now, balance when the shipment arrives.</p> : null}
        </div>
      ) : null}
      {product.channel === "FARM_FRESH" ? (
        <p className="mt-4 rounded-xl bg-farm-light p-3 text-sm text-[#166534]">
          Farm Fresh stock is independent of import shipments. Choose delivery or collection at checkout.
        </p>
      ) : null}
      {product.category.slug === "branding" ? (
        <p className="mt-4 rounded-xl bg-[#fff3e8] p-3 text-sm text-[#6b7280]">
          Custom print available.{" "}
          <Link href="/branding" className="font-semibold text-brand">
            Open the branding builder
          </Link>
          .
        </p>
      ) : null}
    </>
  );

  return (
    <div className="container-page py-0 md:py-8 max-md:!w-full">
      <RecentlyViewedTracker slug={product.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDesk
        mode="store"
        notes={notes}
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
      {related.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-[#eef0f2] bg-white p-4 shadow-sm max-md:mx-3 max-md:mb-24 sm:p-6 md:mt-8">
          <h2 className="text-lg font-semibold text-[#2b2f33]">Customers also viewed</h2>
          <div className="product-grid mt-3">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
