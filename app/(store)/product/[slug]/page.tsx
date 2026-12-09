import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { WishlistButton } from "@/components/wishlist-button";
import { RecentlyViewedTracker } from "@/components/recently-viewed";
import { availabilityLabel, avgRating, discountPercent, formatDate, formatMoney, shipmentStatusLabel } from "@/lib/utils";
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
      reviews: { include: { user: true } },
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

  const off = discountPercent(product.pricePesewas, product.compareAtPesewas);
  const rating = avgRating(product.reviews);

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
        product.availability === "AVAILABLE"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
      url: `${site.url}/product/${product.slug}`,
    },
  };

  return (
    <div className="container-page py-3 md:py-6">
      <RecentlyViewedTracker slug={product.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs text-muted">
        <Link href="/shop">Home</Link> / <Link href={`/shop?category=${product.category.slug}`}>{product.category.name}</Link>
      </p>
      <div className="mt-3 grid gap-6 rounded bg-white p-3 sm:p-4 lg:grid-cols-[1.1fr_1fr_260px] md:mt-4">
        <div className="space-y-3">
          <div className="relative aspect-square overflow-hidden bg-sand">
            {product.images[0] && (
              <Image src={product.images[0].url} alt={product.images[0].alt} fill className="object-contain" />
            )}
            {off > 0 && (
              <span className="absolute right-3 top-3 bg-[#feefde] px-2 py-1 text-sm font-bold text-brand">-{off}%</span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.images.slice(1).map((img) => (
              <div key={img.id} className="relative aspect-square overflow-hidden bg-sand">
                <Image src={img.url} alt={img.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-xl font-semibold leading-snug md:text-2xl">{product.name}</h1>
          <p className="mt-1 text-sm text-muted">
            Brand: <span className="text-brand">{product.brand || "Nofiano"}</span>
            {rating ? ` · ★ ${rating.toFixed(1)} (${product.reviews.length} ratings)` : ""}
          </p>
          <div className="mt-4 border-y border-line py-4">
            <p className="text-2xl font-bold">{formatMoney(product.pricePesewas)}</p>
            {product.compareAtPesewas && product.compareAtPesewas > product.pricePesewas && (
              <p className="text-sm text-muted">
                <span className="line-through">{formatMoney(product.compareAtPesewas)}</span>{" "}
                <span className="text-brand">-{off}%</span>
              </p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="badge bg-sand">{availabilityLabel(product.availability)}</span>
            {product.shipment && <span className="badge bg-[#feefde] text-brand">Shipment {product.shipment.reference}</span>}
          </div>
          <p className="mt-4 text-sm text-muted">{product.description}</p>
          {product.specifications && (
            <p className="mt-3 text-sm">
              <strong>Specs:</strong> {product.specifications}
            </p>
          )}
          {product.channel === "PRE_ORDER" && product.shipment && (
            <div className="mt-4 space-y-1 rounded bg-sand p-4 text-sm">
              <p>Estimated arrival: {product.estimatedArrival}</p>
              <p>Pre-order closes: {product.preOrderClosesAt ? formatDate(product.preOrderClosesAt) : "Open"}</p>
              <p>Shipment status: {shipmentStatusLabel(product.shipment.status)}</p>
              {product.paymentModel !== "FULL" && (
                <p>Pay {product.depositPercent}% now, balance when the shipment arrives.</p>
              )}
            </div>
          )}
          {product.channel === "FARM_FRESH" && (
            <p className="mt-4 rounded bg-farm-light p-3 text-sm">
              Farm Fresh stock is independent of import shipments. Choose delivery or collection at checkout.
            </p>
          )}
          {product.category.slug === "branding" && (
            <p className="mt-4 rounded bg-[#feefde] p-3 text-sm">
              Custom print available.{" "}
              <Link href="/branding" className="font-semibold text-brand">
                Open the branding builder
              </Link>{" "}
              to pick screen, DTG, vinyl, embroidery, sublimation or UV.
            </p>
          )}
          <div className="mt-6">
            <div className="sticky-buy">
              <AddToCart product={product} />
            </div>
            <div className="mt-3">
              <WishlistButton productId={product.id} />
            </div>
          </div>
        </div>
        <aside className="space-y-3">
          <div className="rounded border border-line p-4 text-sm">
            <p className="font-semibold">Delivery & returns</p>
            <p className="mt-2 text-muted">Accra 1–3 days · Other regions 3–7 days for ready stock.</p>
            <p className="mt-2 text-muted">7-day returns on eligible marketplace items.</p>
            <Link href="/policies/shipping" className="mt-2 inline-block text-brand">
              Shipping details
            </Link>
          </div>
          <div className="rounded border border-line p-4 text-sm">
            <p className="font-semibold">Sold by</p>
            <p className="mt-1">Nofiano Official</p>
            <p className="text-muted">100% authentic · Paystack checkout</p>
          </div>
        </aside>
      </div>
      {product.reviews.length > 0 && (
        <section className="mt-6 rounded bg-white p-5">
          <h2 className="text-lg font-bold">Verified customer feedback</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {product.reviews.map((r) => (
              <article key={r.id} className="border border-line p-4">
                <p className="text-sm text-brand">{"★".repeat(r.rating)}</p>
                <h3 className="mt-1 font-medium">{r.title}</h3>
                <p className="mt-2 text-sm text-muted">{r.body}</p>
                <p className="mt-2 text-xs text-muted">
                  {r.user.name}
                  {r.verified ? " · Verified purchase" : ""}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-6 rounded bg-white p-4">
          <h2 className="text-lg font-bold">Customers also viewed</h2>
          <div className="product-grid mt-3">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={{ ...p, rating: avgRating(p.reviews), reviewCount: p.reviews.length }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
