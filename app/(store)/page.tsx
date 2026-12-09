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
            <p className="text-sm font-semibold">Reach customers across Ghana</p>
          </Link>
          <Link href="/request" className="flex flex-1 flex-col justify-between rounded bg-brand p-4 text-white shadow-sm">
            <p className="text-xs font-bold uppercase">Can&apos;t find it?</p>
            <p className="text-sm font-semibold">We&apos;ll source it for you</p>
          </Link>
        </div>
      </div>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-brand px-3 py-2.5 text-white sm:gap-3 sm:px-4 sm:py-3">
          <div>
            <h2 className="text-base font-bold uppercase sm:text-lg">Flash Sales</h2>
            <p className="text-[11px] text-white/80 sm:text-xs">Time left</p>
          </div>
          <FlashCountdown endIso={end.toISOString()} />
          <Link href="/flash-sales" className="text-sm font-semibold underline">
            See All
          </Link>
        </div>
        <div className="product-grid p-2">
          {flash.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 rounded bg-white p-4">
        <h2 className="text-base font-bold sm:text-lg">Shop from our collections</h2>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3 md:grid-cols-8">
          {categoryIcons.map((c) => {
            const Icon = c.icon;
            const href = "href" in c && c.href ? c.href : `/shop?category=${c.slug}`;
            return (
              <Link key={c.slug} href={href} className="flex flex-col items-center gap-1.5 rounded p-1 text-center sm:gap-2 sm:p-2 hover:shadow">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#feefde] text-brand sm:h-12 sm:w-12">
                  <Icon size={20} />
                </span>
                <span className="text-[11px] sm:text-xs">{c.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-lg font-bold">Top deals</h2>
          <Link href="/deals" className="text-sm font-semibold text-brand">
            See All
          </Link>
        </div>
        <div className="product-grid p-2">
          {featured.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between bg-[#feefde] px-4 py-3">
          <div>
            <h2 className="text-lg font-bold">Branding & print</h2>
            <p className="text-xs text-muted">Shirts, cups, bags — screen, DTG, embroidery, sublimation</p>
          </div>
          <Link href="/branding" className="text-sm font-semibold text-brand">
            See All
          </Link>
        </div>
        <div className="product-grid p-2">
          {branding.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between bg-farm px-4 py-3 text-white">
          <h2 className="text-lg font-bold">Farm Fresh</h2>
          <Link href="/farm-fresh" className="text-sm font-semibold underline">
            See All
          </Link>
        </div>
        <div className="product-grid p-2">
          {farm.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>

      <section className="mt-3 overflow-hidden rounded bg-white">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-lg font-bold">Pre-order the next shipment</h2>
          <Link href="/pre-order" className="text-sm font-semibold text-brand">
            See All
          </Link>
        </div>
        <div className="product-grid p-2">
          {preorders.map((p) => (
            <ProductCard key={p.id} product={withRating(p)} />
          ))}
        </div>
      </section>
    </div>
  );
}
