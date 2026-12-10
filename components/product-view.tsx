"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AddToCart } from "./add-to-cart";
import { WishlistButton } from "./wishlist-button";
import { discountPercent, formatMoney } from "@/lib/utils";

type Variant = {
  id: string;
  name: string;
  pricePesewas: number;
  unit: string;
  stock: number;
  available: boolean;
  imageUrl?: string | null;
};

type Product = {
  id: string;
  slug: string;
  name: string;
  pricePesewas: number;
  compareAtPesewas?: number | null;
  unit: string;
  availability: string;
  channel: "MARKETPLACE" | "PRE_ORDER" | "FARM_FRESH";
  minOrderQty: number;
  paymentModel: "FULL" | "DEPOSIT" | "CUSTOM";
  depositPercent: number;
  estimatedArrival?: string | null;
  shipment?: { id: string; reference: string } | null;
  images: { url: string; alt: string }[];
  variants: Variant[];
};

export function ProductView({ product, details }: { product: Product; details?: React.ReactNode }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId),
    [product.variants, variantId],
  );
  const gallery = useMemo(() => {
    const urls = [
      variant?.imageUrl,
      ...product.images.map((i) => i.url),
      ...product.variants.map((v) => v.imageUrl),
    ].filter((u): u is string => Boolean(u));
    return [...new Set(urls)];
  }, [product.images, product.variants, variant?.imageUrl]);
  const [active, setActive] = useState(0);
  const shown = gallery[active] || gallery[0];
  const price = variant?.pricePesewas ?? product.pricePesewas;
  const off = discountPercent(price, product.compareAtPesewas);

  return (
    <>
      <div className="space-y-3">
        <div className="relative aspect-square overflow-hidden bg-white">
          {shown && (
            <Image
              src={shown}
              alt={product.name}
              fill
              className="object-contain p-4"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          )}
          {off > 0 && (
            <span className="absolute right-3 top-3 bg-[#feefde] px-2 py-1 text-sm font-bold text-brand">-{off}%</span>
          )}
        </div>
        {gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {gallery.map((url, idx) => (
              <button
                key={url}
                type="button"
                onClick={() => setActive(idx)}
                className={`relative aspect-square overflow-hidden bg-white ${idx === active ? "ring-2 ring-brand" : ""}`}
              >
                <Image src={url} alt="" fill className="object-contain p-1" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        <h1 className="text-xl font-semibold leading-snug md:text-2xl">{product.name}</h1>
        {details}
        <div className="mt-4 border-y border-line py-4">
          <p className="text-2xl font-bold">{formatMoney(price)}</p>
          {product.compareAtPesewas && product.compareAtPesewas > price && (
            <p className="text-sm text-muted">
              <span className="line-through">{formatMoney(product.compareAtPesewas)}</span>{" "}
              <span className="text-brand">-{off}%</span>
            </p>
          )}
        </div>
        <div className="mt-6">
          <AddToCart
            product={product}
            variantId={variantId}
            onVariantChange={(id) => {
              setVariantId(id);
              const next = product.variants.find((v) => v.id === id)?.imageUrl;
              const idx = gallery.findIndex((u) => u === next);
              if (idx >= 0) setActive(idx);
            }}
          />
        </div>
        <div className="mt-3">
          <WishlistButton productId={product.id} />
        </div>
      </div>
    </>
  );
}
