import Link from "next/link";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";
import { HeroBanners } from "@/components/hero-banners";
import { FlashCountdown } from "@/components/flash-countdown";
import { avgRating } from "@/lib/utils";
import {
  Cpu,
  Shirt,
  Smartphone,
  Sparkles,
  Refrigerator,
  ShoppingBasket,
  Tractor,
  Printer,
} from "lucide-react";

function withRating<T extends { reviews: { rating: number }[] }>(p: T) {
  return {
    ...p,
    rating: avgRating(p.reviews),
    reviewCount: p.reviews.length,
  };
}

const categoryIcons = [
  { slug: "phones", label: "Phones", icon: Smartphone },
  { slug: "electronics", label: "Electronics", icon: Cpu },
  { slug: "fashion", label: "Fashion", icon: Shirt },
  { slug: "home-appliances", label: "Appliances", icon: Refrigerator },
  { slug: "beauty", label: "Beauty", icon: Sparkles },
  { slug: "supermarket", label: "Supermarket", icon: ShoppingBasket },
  { slug: "farm-fresh", href: "/farm-fresh", label: "Farm Fresh", icon: Tractor },
  { slug: "branding", href: "/branding", label: "Branding", icon: Printer },
];

export default async function HomePage() {
  const end = new Date();
  end.setHours(23, 59, 59, 0);

  const [categories, flash, featured, farm, preorders, branding] = await Promise.all([
    db.category.findMany({
      where: { parentId: null, channel: "MARKETPLACE" },
      orderBy: { sortOrder: "asc" },
    }),
    db.product.findMany({
      where: { compareAtPesewas: { not: null } },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      take: 12,
      orderBy: { createdAt: "desc" },
    }),
    db.product.findMany({
      where: { featured: true },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      take: 12,
    }),
    db.product.findMany({
      where: { channel: "FARM_FRESH" },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      take: 6,
    }),
    db.product.findMany({
      where: { channel: "PRE_ORDER" },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      take: 6,
    }),
    db.product.findMany({
      where: { category: { slug: "branding" } },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        shipment: true,
        reviews: { select: { rating: true } },
      },
      take: 6,
    }),
  ]);

  return (
    <div className="container-page py-3 md:py-4">
      <div className="grid gap-3 lg:grid-cols-[220px_1fr_200px]">
        <aside className="hidden rounded bg-white p-3 shadow-sm lg:block">
          <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wide text-muted">Categories</p>
          <nav className="grid text-[13px]">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?category=${c.slug}`} className="rounded px-2 py-1.5 hover:bg-sand hover:text-brand">
                {c.name}
              </Link>
            ))}
            <Link href="/farm-fresh" className="rounded px-2 py-1.5 hover:bg-sand hover:text-brand">
              Farm Fresh
            </Link>
            <Link href="/pre-order" className="rounded px-2 py-1.5 hover:bg-sand hover:text-brand">
              Pre-order shipments
            </Link>
            <Link href="/request" className="rounded px-2 py-1.5 hover:bg-sand hover:text-brand">
              Request Anything
            </Link>
          </nav>
        </aside>
        <HeroBanners />
        <div className="hidden flex-col gap-3 lg:flex">
          <Link href="/help" className="flex flex-1 flex-col justify-between rounded bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase text-brand">Help Center</p>
            <p className="text-sm font-semibold">How to shop, pay and track</p>
          </Link>
          <Link href="/sell" className="flex flex-1 flex-col justify-between rounded bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase text-brand">Sell on Nofiano</p>
            <p className="text-sm font-semibold">Open your shop today</p>
          </Link>
          <Link href="/request" className="flex flex-1 flex-col justify-between rounded bg-brand p-4 text-white shadow-sm">
            <p className="text-xs font-bold uppercase">Global Sourcing</p>
            <p className="text-sm font-semibold">If it exists, we can get it</p>
          </Link>
        </div>
      </div>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center gap-2 bg-brand px-3 py-2 text-white sm:gap-3 sm:px-4 sm:py-3">
          <h2 className="shrink-0 text-sm font-bold uppercase sm:text-lg">Flash Sales</h2>
          <FlashCountdown endIso={end.toISOString()} />
          <Link href="/flash-sales" className="ml-auto shrink-0 text-xs font-semibold underline sm:text-sm">
            See all
          </Link>
        </div>
        <div className="product-grid p-1.5 sm:p-2">
          {flash.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 rounded bg-white px-3 py-3 sm:p-4">
        <h2 className="text-sm font-bold sm:text-lg">Shop from our collections</h2>
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-8 md:gap-3 md:overflow-visible">
          {categoryIcons.map((c) => {
            const Icon = c.icon;
            const href = "href" in c && c.href ? c.href : `/shop?category=${c.slug}`;
            return (
              <Link
                key={c.slug}
                href={href}
                className="flex w-[4.4rem] shrink-0 flex-col items-center gap-1.5 text-center md:w-auto md:p-2"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#feefde] text-brand">
                  <Icon size={20} />
                </span>
                <span className="text-[11px] leading-tight">{c.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4 sm:py-3">
          <h2 className="min-w-0 truncate text-sm font-bold sm:text-lg">Top deals</h2>
          <Link href="/deals" className="shrink-0 text-xs font-semibold text-brand sm:text-sm">
            See all
          </Link>
        </div>
        <div className="product-grid p-1.5 sm:p-2">
          {featured.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between gap-3 bg-[#feefde] px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold sm:text-lg">Branding & print</h2>
            <p className="truncate text-[11px] text-muted sm:text-xs">Shirts, cups, bags — screen, DTG, embroidery</p>
          </div>
          <Link href="/branding" className="shrink-0 text-xs font-semibold text-brand sm:text-sm">
            See all
          </Link>
        </div>
        <div className="product-grid p-1.5 sm:p-2">
          {branding.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between gap-3 bg-farm px-3 py-2.5 text-white sm:px-4 sm:py-3">
          <h2 className="min-w-0 truncate text-sm font-bold sm:text-lg">Farm Fresh</h2>
          <Link href="/farm-fresh" className="shrink-0 text-xs font-semibold underline sm:text-sm">
            See all
          </Link>
        </div>
        <div className="product-grid p-1.5 sm:p-2">
          {farm.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
          <h2 className="min-w-0 truncate text-sm font-bold sm:text-lg">Pre-order the next shipment</h2>
          <Link href="/pre-order" className="shrink-0 text-xs font-semibold text-brand sm:text-sm">
            See all
          </Link>
        </div>
        <div className="product-grid p-1.5 sm:p-2">
          {preorders.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>
    </div>
  );
}
