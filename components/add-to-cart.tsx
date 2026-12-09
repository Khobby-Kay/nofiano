"use client";

import { useMemo, useState } from "react";
import { useCart } from "./cart-provider";
import { formatMoney } from "@/lib/utils";

type Variant = {
  id: string;
  name: string;
  pricePesewas: number;
  unit: string;
  stock: number;
  available: boolean;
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

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [qty, setQty] = useState(product.minOrderQty || 1);
  const [added, setAdded] = useState(false);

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

  const canBuy = ["AVAILABLE", "PRE_ORDER"].includes(product.availability);

  function onAdd() {
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url ?? "",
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
      {product.variants.length > 0 && (
        <label className="block text-sm">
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
      <button disabled={!canBuy} onClick={onAdd} className="btn btn-primary w-full">
        {added ? "Added to cart" : product.channel === "PRE_ORDER" ? "Pre-order now" : "Add to cart"}
      </button>
    </div>
  );
}
