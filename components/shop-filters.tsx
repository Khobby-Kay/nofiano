"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Cat = { id: string; name: string; slug: string };
type Ship = { id: string; reference: string; name: string };

export function ShopFilters({ categories, shipments }: { categories: Cat[]; shipments: Ship[] }) {
  const router = useRouter();
  const params = useSearchParams();

  function set(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/shop?${next.toString()}`);
  }

  return (
    <aside className="space-y-4 text-sm">
      <p className="font-bold">Filter</p>
      <label className="block text-sm">
        Category
        <select className="mt-1" value={params.get("category") ?? ""} onChange={(e) => set("category", e.target.value)}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        Availability
        <select
          className="mt-1"
          value={params.get("availability") ?? ""}
          onChange={(e) => set("availability", e.target.value)}
        >
          <option value="">All</option>
          <option value="AVAILABLE">In stock</option>
          <option value="PRE_ORDER">Pre-order</option>
          <option value="COMING_SOON">Coming soon</option>
          <option value="OUT_OF_STOCK">Out of stock</option>
        </select>
      </label>
      <label className="block text-sm">
        Channel
        <select className="mt-1" value={params.get("channel") ?? ""} onChange={(e) => set("channel", e.target.value)}>
          <option value="">All</option>
          <option value="MARKETPLACE">Shop</option>
          <option value="PRE_ORDER">Pre-order</option>
          <option value="FARM_FRESH">Farm Fresh</option>
        </select>
      </label>
      <label className="block text-sm">
        Shipment
        <select className="mt-1" value={params.get("shipment") ?? ""} onChange={(e) => set("shipment", e.target.value)}>
          <option value="">All</option>
          {shipments.map((s) => (
            <option key={s.id} value={s.reference}>
              {s.reference} — {s.name}
            </option>
          ))}
        </select>
      </label>
    </aside>
  );
}
