"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "./cart-provider";
import { formatMoney } from "@/lib/utils";
import { cn } from "@/lib/utils";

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
  unit: string;
  availability: string;
  channel: "MARKETPLACE" | "PRE_ORDER" | "FARM_FRESH";
  minOrderQty: number;
  paymentModel: "FULL" | "DEPOSIT" | "CUSTOM";
  depositPercent: number;
  estimatedArrival?: string | null;
  shipment?: { id: string; reference: string } | null;
  images: { url: string }[];
  variants: Variant[];
};

export function AddToCart({
  product,
  variantId: controlledId,
  onVariantChange,
  hideVariants,
}: {
  product: Product;
  variantId?: string;
  onVariantChange?: (id: string) => void;
  hideVariants?: boolean;
}) {
  const { add } = useCart();
  const [internalId, setInternalId] = useState(product.variants[0]?.id ?? "");
  const [qty, setQty] = useState(product.minOrderQty || 1);
  const [added, setAdded] = useState(false);
  const variantId = controlledId ?? internalId;

  function setVariantId(id: string) {
    setInternalId(id);
    onVariantChange?.(id);
  }

  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId),
    [product.variants, variantId],
  );
  const price = variant?.pricePesewas ?? product.pricePesewas;
  const unit = variant?.unit ?? product.unit;
  const due =
    product.paymentModel === "FULL"
      ? price * qty
      : Math.round((price * qty * product.depositPercent) / 100);
  const pictured = product.variants.some((v) => v.imageUrl);

  const canBuy = ["AVAILABLE", "PRE_ORDER"].includes(product.availability);

  function onAdd() {
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: variant?.imageUrl || product.images[0]?.url || "",
      variantId: variant?.id,
      variantName: variant?.name,
      quantity: qty,
      unit,
      unitPricePesewas: price,
      channel: product.channel,
      availability: product.availability,
      shipmentId: product.shipment?.id,
      shipmentRef: product.shipment?.reference,
      estimatedArrival: product.estimatedArrival ?? undefined,
      paymentModel: product.paymentModel,
      depositPercent: product.depositPercent,
      minOrderQty: product.minOrderQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  if (product.availability === "COMING_SOON" || product.availability === "OUT_OF_STOCK") {
    return (
      <form action="/api/notify" method="post" className="space-y-3">
        <input type="hidden" name="productId" value={product.id} />
        <input name="email" type="email" required placeholder="Email for restock alerts" />
        <button className="btn btn-primary w-full">Notify me</button>
      </form>
    );
  }

  if (product.availability === "REQUEST_ONLY") {
    return (
      <a href="/request" className="btn btn-gold w-full">
        Request this product
      </a>
    );
  }

  return (
    <div className="space-y-4">
      {product.variants.length > 0 && pictured && (
        <div className={cn(hideVariants && "md:hidden")}>
          <p className="text-sm font-medium">Variation · {variant?.name}</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                disabled={!v.available}
                onClick={() => setVariantId(v.id)}
                className={cn(
                  "overflow-hidden rounded border text-left",
                  variantId === v.id ? "border-brand ring-2 ring-brand/30" : "border-line",
                )}
              >
                {v.imageUrl ? (
                  <span className="relative block aspect-square bg-sand">
                    <Image src={v.imageUrl} alt={v.name} fill className="object-cover" sizes="160px" />
                  </span>
                ) : null}
                <span className="block px-2 py-1.5">
                  <span className="block text-xs font-semibold">{v.name}</span>
                  <span className="block text-[11px] text-muted">{formatMoney(v.pricePesewas)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      {product.variants.length > 0 && !pictured && (
        <label className={cn("block text-sm", hideVariants && "md:hidden")}>
          Variation
          <select className="mt-1" value={variantId} onChange={(e) => setVariantId(e.target.value)}>
            {product.variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.available}>
                {v.name} — {formatMoney(v.pricePesewas)} / {v.unit}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="block text-sm">
        Quantity {unit ? `(${unit})` : ""}
        <input
          className="mt-1"
          type="number"
          min={product.minOrderQty}
          value={qty}
          onChange={(e) => setQty(Math.max(product.minOrderQty, Number(e.target.value) || 1))}
        />
      </label>
      {product.paymentModel !== "FULL" && (
        <p className="rounded-2xl bg-sand p-3 text-sm">
          Deposit due now ({product.depositPercent}%): <strong>{formatMoney(due)}</strong>
        </p>
      )}
      <div className="hidden md:block">
        <button disabled={!canBuy} onClick={onAdd} className="btn btn-primary w-full">
          {added ? "Added to cart" : product.channel === "PRE_ORDER" ? "Pre-order now" : "Add to cart"}
        </button>
      </div>
      <div className="sticky-buy">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-muted">{variant?.name || product.name}</p>
          <p className="text-base font-extrabold leading-none">{formatMoney(due)}</p>
        </div>
        <button disabled={!canBuy} onClick={onAdd} className="btn btn-primary min-h-11 flex-1">
          {added ? "Added" : product.channel === "PRE_ORDER" ? "Pre-order" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
