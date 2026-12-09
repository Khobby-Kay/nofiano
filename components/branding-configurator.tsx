"use client";

import { useEffect, useMemo, useState } from "react";
import { useCart } from "./cart-provider";
import { BRANDING_COLORS, BRANDING_SIZES, PRINT_METHODS } from "@/lib/branding";
import { formatMoney } from "@/lib/utils";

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
  images: { url: string }[];
  specifications: string | null;
};

export function BrandingConfigurator({ products }: { products: Product[] }) {
  const { add } = useCart();
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [printId, setPrintId] = useState<(typeof PRINT_METHODS)[number]["id"]>("dtg");
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("White");
  const [qty, setQty] = useState(1);
  const [artwork, setArtwork] = useState("");
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === productId) ?? products[0];
  const print = PRINT_METHODS.find((p) => p.id === printId) ?? PRINT_METHODS[1];
  const apparel = /shirt|polo|hoodie|tote|cap/i.test(product?.name ?? "");

  const allowed = useMemo(() => {
    const spec = product?.specifications || "";
    const list = PRINT_METHODS.filter((m) => spec.includes(m.id) || spec.length === 0);
    return list.length ? list : [...PRINT_METHODS];
  }, [product]);

  useEffect(() => {
    if (!allowed.some((m) => m.id === printId)) {
      setPrintId(allowed[0].id);
      setQty((q) => Math.max(q, allowed[0].minQty));
    }
  }, [allowed, printId]);

  const unitPrice = (product?.pricePesewas ?? 0) + print.surchargePesewas;
  const minQty = Math.max(product?.minOrderQty ?? 1, print.minQty);

  function onAdd() {
    if (!product) return;
    const quantity = Math.max(minQty, qty);
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url ?? "",
      variantName: apparel
        ? `${size} · ${color} · ${print.name}`
        : `${color} · ${print.name}`,
      quantity,
      unit: product.unit,
      unitPricePesewas: unitPrice,
      channel: product.channel,
      availability: product.availability,
      paymentModel: product.paymentModel,
      depositPercent: product.depositPercent,
      minOrderQty: minQty,
      note: artwork.trim() || undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  if (!product) return null;

  return (
    <div className="card space-y-4 p-5">
      <h2 className="text-lg font-bold">Build your branded order</h2>
      <label className="block text-sm">
        Item
        <select className="mt-1" value={product.id} onChange={(e) => setProductId(e.target.value)}>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} — from {formatMoney(p.pricePesewas)}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-medium">Print type</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {allowed.map((m) => (
            <label
              key={m.id}
              className={`cursor-pointer rounded border p-3 text-sm ${
                printId === m.id ? "border-brand bg-[#feefde]" : "border-line"
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name="print"
                checked={printId === m.id}
                onChange={() => {
                  setPrintId(m.id);
                  setQty((q) => Math.max(q, m.minQty));
                }}
              />
              <span className="font-semibold">{m.name}</span>
              <span className="mt-1 block text-xs text-muted">{m.short}</span>
              <span className="mt-1 block text-xs">
                {m.surchargePesewas ? `+${formatMoney(m.surchargePesewas)} / item` : "Included"} · min {m.minQty}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {apparel && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Size
            <select className="mt-1" value={size} onChange={(e) => setSize(e.target.value)}>
              {BRANDING_SIZES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            Colour
            <select className="mt-1" value={color} onChange={(e) => setColor(e.target.value)}>
              {BRANDING_COLORS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      {!apparel && (
        <label className="block text-sm">
          Colour
          <select className="mt-1" value={color} onChange={(e) => setColor(e.target.value)}>
            {BRANDING_COLORS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      )}
      <label className="block text-sm">
        Quantity (min {minQty})
        <input
          className="mt-1"
          type="number"
          min={minQty}
          value={qty}
          onChange={(e) => setQty(Math.max(minQty, Number(e.target.value) || minQty))}
        />
      </label>
      <label className="block text-sm">
        Artwork notes
        <textarea
          className="mt-1"
          rows={3}
          placeholder="Logo colours, placement (front / back / wrap), text to print, WhatsApp for file transfer"
          value={artwork}
          onChange={(e) => setArtwork(e.target.value)}
        />
      </label>
      <p className="text-lg font-bold">
        {formatMoney(unitPrice * Math.max(minQty, qty))}{" "}
        <span className="text-sm font-normal text-muted">({formatMoney(unitPrice)} each)</span>
      </p>
      <button className="btn btn-primary w-full" onClick={onAdd}>
        {added ? "Added to cart" : "Add branded order"}
      </button>
    </div>
  );
}
