"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Copy, Link2, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { AddToCart } from "./add-to-cart";
import { WishlistButton } from "./wishlist-button";
import { formatMoney, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export type DeskVariant = {
  id: string;
  name: string;
  pricePesewas: number;
  unit: string;
  stock: number;
  available: boolean;
  imageUrl?: string | null;
};

export type DeskReview = {
  id: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  userName: string;
};

export type DeskProduct = {
  id: string;
  slug: string;
  name: string;
  sku?: string | null;
  description: string;
  specifications?: string | null;
  brand?: string | null;
  pricePesewas: number;
  compareAtPesewas?: number | null;
  unit: string;
  availability: string;
  channel: "MARKETPLACE" | "PRE_ORDER" | "FARM_FRESH";
  minOrderQty: number;
  paymentModel: "FULL" | "DEPOSIT" | "CUSTOM";
  depositPercent: number;
  estimatedArrival?: string | null;
  category: { name: string; slug: string };
  inventoryQty: number;
  images: { url: string; alt: string }[];
  variants: DeskVariant[];
  reviews: DeskReview[];
  shipment?: { id: string; reference: string; status: string } | null;
  rating: number | null;
};

function stars(n: number) {
  const v = Math.max(0, Math.min(5, Math.round(n)));
  return "★".repeat(v) + "☆".repeat(5 - v);
}

function productUrl(slug: string) {
  if (typeof window === "undefined") return `/product/${slug}`;
  return `${window.location.origin}/product/${slug}`;
}

export function ProductDesk({
  product,
  mode,
  notes,
}: {
  product: DeskProduct;
  mode: "store" | "admin";
  notes?: React.ReactNode;
}) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId),
    [product.variants, variantId],
  );
  const gallery = useMemo(() => {
    const urls = [
      ...product.images.map((i) => i.url),
      ...product.variants.map((v) => v.imageUrl),
    ].filter((u): u is string => Boolean(u));
    return [...new Set(urls)];
  }, [product.images, product.variants]);
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [rateOpen, setRateOpen] = useState(false);
  const shown = gallery[active] || gallery[0];
  const price = variant?.pricePesewas ?? product.pricePesewas;
  const qty = variant ? variant.stock : product.inventoryQty;
  const rows = product.variants.length
    ? product.variants
    : [
        {
          id: product.id,
          name: "Default",
          pricePesewas: product.pricePesewas,
          unit: product.unit,
          stock: product.inventoryQty,
          available: true,
          imageUrl: product.images[0]?.url,
        },
      ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(productUrl(product.slug));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  function pickVariant(id: string) {
    setVariantId(id);
    const next = product.variants.find((v) => v.id === id)?.imageUrl;
    const idx = gallery.findIndex((u) => u === next);
    if (idx >= 0) setActive(idx);
  }

  return (
    <div className="product-desk">
      <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className={cn(mode === "store" && "max-md:hidden")}>
          <h1 className="text-xl font-semibold tracking-tight text-[#2b2f33] sm:text-[28px]">Product</h1>
          <p className="mt-1 text-xs text-[#9aa0a6]">
            Home <span className="text-brand">{" > "}Product{" > "}{product.name}</span>
          </p>
        </div>
        {mode === "admin" ? (
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#e8eaed] bg-white px-4 text-sm font-semibold text-[#5c6166]"
            >
              View store
            </Link>
            <button
              type="button"
              onClick={() => setRateOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#22c55e] px-4 text-sm font-semibold text-white"
            >
              <Star size={15} /> Add Rating
            </button>
            <Link
              href={`/admin/products/${product.id}/edit`}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#22d3ee] px-4 text-sm font-semibold text-white"
            >
              <Pencil size={15} /> Edit Product
            </Link>
          </div>
        ) : null}
      </div>

      <div className="grid items-start gap-4 md:gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.9fr)]">
        <section className="order-1 overflow-hidden rounded-2xl border border-[#eef0f2] bg-white shadow-sm max-md:rounded-none max-md:border-x-0 xl:col-start-1 xl:row-start-1">
          <div className="hidden flex-wrap items-start justify-between gap-3 p-4 sm:p-7 md:flex">
            <div className="min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-[#2b2f33] sm:text-2xl">{product.name}</h2>
              <p className="mt-2 text-sm text-[#6b7280]">
                <span className="text-brand">{product.category.name}</span>
                <span className="mx-2 hidden text-[#d1d5db] sm:inline">|</span>
                <span className="mt-1 block text-xs sm:mt-0 sm:inline">SKU: {product.sku || product.slug}</span>
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-flex rounded-md bg-[#dcfce7] px-2.5 py-1 text-xs font-semibold text-[#16a34a]">
                {qty} in stock
              </span>
              <p className="mt-2 text-sm text-[#6b7280]">
                Price: <span className="font-semibold text-[#2b2f33]">{formatMoney(price)}</span>
              </p>
              <p className="mt-1 text-sm">
                <span className="tracking-wide text-[#22c55e]">{stars(product.rating || 0)}</span>
                <span className="ml-2 text-xs text-[#9aa0a6]">
                  {(product.rating || 0).toFixed(1)} ({product.reviews.length})
                </span>
              </p>
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden bg-[#fafbfc] sm:aspect-auto sm:min-h-[380px] md:mx-7 md:mb-7 md:rounded-2xl">
            {shown ? (
              <Image
                src={shown}
                alt={product.name}
                fill
                className="object-contain p-3 sm:p-6"
                sizes="(min-width: 1280px) 50vw, 100vw"
                priority
              />
            ) : null}
          </div>

          {gallery.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto px-3 py-3 md:hidden">
              {gallery.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={cn(
                    "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border bg-[#fafbfc]",
                    idx === active ? "border-brand ring-2 ring-brand/20" : "border-[#e8eaed]",
                  )}
                >
                  <Image src={url} alt="" fill className="object-contain p-1" sizes="56px" />
                </button>
              ))}
            </div>
          ) : null}

          <div className="flex items-start justify-between gap-3 px-4 pb-4 pt-3 md:hidden">
            <div className="min-w-0">
              <h2 className="text-[1.35rem] font-extrabold leading-tight tracking-tight text-[#2b2f33]">{product.name}</h2>
              <p className="mt-1 text-xs text-[#6b7280]">
                <span className="text-brand">{product.category.name}</span>
              </p>
              <p className="mt-2 text-xl font-extrabold">{formatMoney(price)}</p>
              {product.compareAtPesewas && product.compareAtPesewas > price ? (
                <p className="text-sm text-muted line-through">{formatMoney(product.compareAtPesewas)}</p>
              ) : null}
              <p className="mt-1 text-sm">
                <span className="tracking-wide text-[#22c55e]">{stars(product.rating || 0)}</span>
                <span className="ml-2 text-xs text-[#9aa0a6]">
                  {(product.rating || 0).toFixed(1)} ({product.reviews.length})
                </span>
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <span className="rounded-md bg-[#dcfce7] px-2 py-1 text-[11px] font-semibold text-[#16a34a]">
                {qty} in stock
              </span>
              {mode === "store" ? <WishlistButton productId={product.id} /> : null}
            </div>
          </div>
        </section>

        <div className="order-2 max-md:px-3 xl:col-start-2 xl:row-start-1">
          <section className="overflow-hidden rounded-2xl border border-[#eef0f2] bg-white shadow-sm">
            <div className="hidden items-center justify-between border-b border-[#eef0f2] px-5 py-4 md:flex">
              <div>
                <h3 className="font-semibold text-[#2b2f33]">Express Checkout</h3>
                <p className="mt-0.5 text-xs text-[#9aa0a6]">Direct order link for this product.</p>
              </div>
              {mode === "admin" ? (
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-[#22c55e] text-white"
                  title="Add"
                >
                  <Plus size={16} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={copyLink}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-[#22c55e] text-white"
                  title="Copy link"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>
            <div className="hidden overflow-x-auto px-5 py-3 md:block">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead>
                  <tr className="text-[11px] font-bold uppercase tracking-wide text-[#9aa0a6]">
                    <th className="py-2 pr-3">Name</th>
                    <th className="px-3 py-2">Quantity</th>
                    <th className="px-3 py-2">Variant name</th>
                    <th className="px-3 py-2">URL</th>
                    <th className="py-2 pl-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const selected = row.id === variantId || (!variantId && row.id === product.id);
                    return (
                      <tr key={row.id} className={cn("border-t border-[#f3f4f6]", selected && "bg-[#fff8f1]")}>
                        <td className="py-3 pr-3 font-medium text-[#2b2f33]">{product.name}</td>
                        <td className="px-3 py-3 text-[#6b7280]">{row.stock}</td>
                        <td className="px-3 py-3">
                          <button type="button" onClick={() => pickVariant(row.id)} className="text-left text-brand">
                            {row.name}
                          </button>
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={copyLink}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1 font-semibold text-[#16a34a]"
                          >
                            <Link2 size={12} /> {copied ? "Copied" : "Copy Link"}
                          </button>
                        </td>
                        <td className="py-3 pl-3">
                          <div className="flex justify-end gap-1.5">
                            {mode === "admin" ? (
                              <>
                                <Link
                                  href={`/admin/products/${product.id}/edit`}
                                  className="grid h-8 w-8 place-items-center rounded-lg bg-[#22d3ee] text-white"
                                >
                                  <Pencil size={13} />
                                </Link>
                                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#fb7185] text-white opacity-50">
                                  <Trash2 size={13} />
                                </span>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={copyLink}
                                className="grid h-8 w-8 place-items-center rounded-lg bg-[#f97316] text-white"
                                title="Copy"
                              >
                                <Copy size={13} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {mode === "store" ? (
              <div className="border-t border-[#eef0f2] px-4 py-4 sm:px-5 md:border-t-0">
                <AddToCart
                  product={product}
                  variantId={variantId}
                  onVariantChange={pickVariant}
                  hideVariants
                />
                <div className="mt-3 hidden md:block">
                  <WishlistButton productId={product.id} />
                </div>
              </div>
            ) : null}
          </section>
        </div>

        <section className="order-3 rounded-2xl border border-[#eef0f2] bg-white p-4 shadow-sm max-md:mx-3 sm:p-7 xl:col-start-1 xl:row-start-2">
          <h3 className="text-sm font-bold text-[#2b2f33]">Description</h3>
          <p className="mt-2 whitespace-pre-line text-[15px] leading-7 text-[#6b7280]">{product.description}</p>
          {product.specifications ? (
            <p className="mt-3 text-sm text-[#6b7280]">
              <span className="font-semibold text-[#2b2f33]">Specs: </span>
              {product.specifications}
            </p>
          ) : null}
          {notes}
        </section>

        <div className="order-4 grid gap-4 max-md:mx-3 max-md:mb-20 md:grid-cols-2 xl:col-start-2 xl:row-start-2 xl:grid-cols-1 2xl:grid-cols-2">
          <section className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-[#2b2f33]">Ratings</h3>
              {mode === "admin" ? (
                <button type="button" onClick={() => setRateOpen((v) => !v)} className="text-xs font-semibold text-brand">
                  {rateOpen ? "Close" : "Add"}
                </button>
              ) : null}
            </div>
            {mode === "admin" && rateOpen ? <RatingForm productId={product.id} /> : null}
            {product.reviews.length ? (
              <ul className="space-y-5">
                {product.reviews.slice(0, 4).map((r) => (
                  <li key={r.id}>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-[#2b2f33]">{r.title}</h4>
                      <span className="text-[11px] tracking-wide text-[#22c55e]">{stars(r.rating)}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#6b7280]">{r.body}</p>
                    <p className="mt-2 text-[11px] text-[#9aa0a6]">
                      by {r.userName} · {formatDate(r.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#9aa0a6]">No ratings yet.</p>
            )}
          </section>

          <section className="hidden rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm md:block">
            <h3 className="font-semibold text-[#2b2f33]">Gallery</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {gallery.slice(0, 4).map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={cn(
                    "relative aspect-square overflow-hidden rounded-xl border bg-[#fafbfc]",
                    idx === active ? "border-brand ring-2 ring-brand/20" : "border-[#e8eaed]",
                  )}
                >
                  <Image src={url} alt="" fill className="object-contain p-2" sizes="160px" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function RatingForm({ productId }: { productId: string }) {
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch(`/api/admin/products/${productId}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rating: Number(form.get("rating")),
        title: form.get("title"),
        body: form.get("body"),
      }),
    });
    if (res.ok) {
      setMsg("Saved");
      window.location.reload();
    } else setMsg("Could not save rating.");
  }

  return (
    <form onSubmit={onSubmit} className="mb-5 space-y-2 rounded-xl bg-[#f7f8f9] p-3">
      <select name="rating" defaultValue="5" className="text-sm">
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n} stars
          </option>
        ))}
      </select>
      <input name="title" required placeholder="Headline" />
      <textarea name="body" required rows={3} placeholder="Review" />
      <button className="btn btn-primary h-10 min-h-0 w-fit rounded-xl px-4 text-sm">Save rating</button>
      {msg ? <p className="text-xs text-[#6b7280]">{msg}</p> : null}
    </form>
  );
}
