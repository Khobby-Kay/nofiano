"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Category = { id: string; name: string };
type Shipment = { id: string; reference: string };
type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  pricePesewas: number;
  categoryId: string;
  channel: string;
  availability: string;
  paymentModel: string;
  depositPercent: number;
  shipmentId: string | null;
  unit: string;
  featured: boolean;
  minOrderQty: number;
  estimatedArrival: string | null;
  images: { url: string }[];
  inventory: { quantity: number } | null;
};

export function ProductForm({
  product,
  categories,
  shipments,
}: {
  product?: Product;
  categories: Category[];
  shipments: Shipment[];
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
      method: product ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    if (!res.ok) {
      const json = await res.json();
      setError(json.error || "Save failed");
      return;
    }
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid max-w-2xl gap-4">
      <input name="name" required defaultValue={product?.name} placeholder="Name" />
      <input name="slug" defaultValue={product?.slug} placeholder="Slug (optional)" />
      <textarea name="description" required rows={5} defaultValue={product?.description} placeholder="Description" />
      <input name="price" type="number" step="0.01" required defaultValue={product ? product.pricePesewas / 100 : ""} placeholder="Price GHS" />
      <input name="stock" type="number" defaultValue={product?.inventory?.quantity ?? 0} placeholder="Stock" />
      <input name="unit" defaultValue={product?.unit ?? "piece"} placeholder="Unit" />
      <input name="image" defaultValue={product?.images[0]?.url} placeholder="Image URL" />
      <select name="categoryId" defaultValue={product?.categoryId}>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select name="channel" defaultValue={product?.channel ?? "MARKETPLACE"}>
        <option value="MARKETPLACE">Marketplace</option>
        <option value="PRE_ORDER">Pre-order</option>
        <option value="FARM_FRESH">Farm Fresh</option>
      </select>
      <select name="availability" defaultValue={product?.availability ?? "AVAILABLE"}>
        <option value="AVAILABLE">Available</option>
        <option value="PRE_ORDER">Pre-order</option>
        <option value="COMING_SOON">Coming soon</option>
        <option value="OUT_OF_STOCK">Out of stock</option>
        <option value="REQUEST_ONLY">Request only</option>
      </select>
      <select name="paymentModel" defaultValue={product?.paymentModel ?? "FULL"}>
        <option value="FULL">Full payment</option>
        <option value="DEPOSIT">Deposit</option>
        <option value="CUSTOM">Custom</option>
      </select>
      <input name="depositPercent" type="number" defaultValue={product?.depositPercent ?? 100} placeholder="Deposit %" />
      <select name="shipmentId" defaultValue={product?.shipmentId ?? ""}>
        <option value="">No shipment</option>
        {shipments.map((s) => (
          <option key={s.id} value={s.id}>
            {s.reference}
          </option>
        ))}
      </select>
      <input name="estimatedArrival" defaultValue={product?.estimatedArrival ?? ""} placeholder="Arrival window" />
      <label className="flex items-center gap-2 text-sm">
        <input className="w-auto" type="checkbox" name="featured" defaultChecked={product?.featured} />
        Featured
      </label>
      <button className="btn btn-primary w-fit">Save product</button>
      {error && <p className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
