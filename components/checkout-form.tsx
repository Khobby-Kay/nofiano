"use client";

import { FormEvent, useMemo, useState } from "react";
import { useCart } from "./cart-provider";
import { cartTotals, clearCart, groupCart } from "@/lib/cart";
import { formatMoney } from "@/lib/utils";

type Zone = { id: string; name: string; feePesewas: number };
type Pickup = { id: string; name: string; address: string };
type Slot = { id: string; label: string; date: string; kind: string; capacity: number; booked: number };

export function CheckoutForm({
  zones,
  pickups,
  slots,
  user,
}: {
  zones: Zone[];
  pickups: Pickup[];
  slots: Slot[];
  user: {
    name: string;
    email: string;
    phone: string | null;
    addresses: { id: string; line1: string; city: string; label: string }[];
  } | null;
}) {
  const { items } = useCart();
  const totals = cartTotals(items);
  const groups = useMemo(() => groupCart(items), [items]);
  const [zoneId, setZoneId] = useState(zones[0]?.id ?? "");
  const [method, setMethod] = useState<"LOCAL_DELIVERY" | "PICKUP" | "NATIONWIDE">("LOCAL_DELIVERY");
  const [slotId, setSlotId] = useState(slots[0]?.id ?? "");
  const [coupon, setCoupon] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const zone = zones.find((z) => z.id === zoneId);
  const shipping = method === "PICKUP" ? 0 : zone?.feePesewas ?? 0;
  const payable = totals.dueNow + shipping;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!items.length) return;
    setBusy(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items,
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        line1: form.get("line1"),
        city: form.get("city"),
        region: form.get("region"),
        method,
        zoneId,
        pickupId: form.get("pickupId"),
        slotId: groups.farm.length ? slotId : null,
        coupon,
        notes: form.get("notes"),
      }),
    });
    const json = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(json.error || "Checkout failed");
      return;
    }
    clearCart();
    window.location.href = json.authorizationUrl;
  }

  if (!items.length) {
    return <p className="mt-8">Your cart is empty.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <div className="card space-y-3 p-4 sm:p-5">
          <h2 className="font-medium">Contact</h2>
          <input name="name" required defaultValue={user?.name ?? ""} placeholder="Full name" />
          <input name="email" type="email" required defaultValue={user?.email ?? ""} placeholder="Email" />
          <input name="phone" required defaultValue={user?.phone ?? ""} placeholder="Phone / WhatsApp" />
        </div>
        <div className="card space-y-3 p-4 sm:p-5">
          <h2 className="font-medium">Delivery</h2>
          <select value={method} onChange={(e) => setMethod(e.target.value as typeof method)}>
            <option value="LOCAL_DELIVERY">Local delivery</option>
            <option value="NATIONWIDE">Nationwide delivery</option>
            <option value="PICKUP">Pickup</option>
          </select>
          {method !== "PICKUP" && (
            <>
              <select value={zoneId} onChange={(e) => setZoneId(e.target.value)}>
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} — {formatMoney(z.feePesewas)}
                  </option>
                ))}
              </select>
              <input name="line1" required placeholder="Street address" defaultValue={user?.addresses[0]?.line1} />
              <div className="grid gap-3 md:grid-cols-2">
                <input name="city" required placeholder="City" defaultValue={user?.addresses[0]?.city ?? "Accra"} />
                <input name="region" required placeholder="Region" defaultValue="Greater Accra" />
              </div>
            </>
          )}
          {method === "PICKUP" && (
            <select name="pickupId">
              {pickups.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.address}
                </option>
              ))}
            </select>
          )}
          {groups.farm.length > 0 && (
            <label className="block text-sm">
              Farm Fresh slot
              <select className="mt-1" value={slotId} onChange={(e) => setSlotId(e.target.value)}>
                {slots.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label} ({s.kind})
                  </option>
                ))}
              </select>
            </label>
          )}
          <textarea name="notes" rows={3} placeholder="Preparation notes, e.g. dress chicken, extra pepper" />
        </div>
      </div>
      <aside className="card h-fit space-y-3 p-5 max-md:sticky max-md:bottom-[calc(var(--tab-h)+var(--safe-bottom))] max-md:z-20">
        <p className="flex justify-between text-sm">
          <span>Due now</span>
          <span>{formatMoney(totals.dueNow)}</span>
        </p>
        <p className="flex justify-between text-sm">
          <span>Delivery</span>
          <span>{formatMoney(shipping)}</span>
        </p>
        {totals.balance > 0 && (
          <p className="flex justify-between text-sm text-muted">
            <span>Pre-order balance later</span>
            <span>{formatMoney(totals.balance)}</span>
          </p>
        )}
        <input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} placeholder="Discount code" />
        <p className="flex justify-between font-medium">
          <span>Payable now</span>
          <span>{formatMoney(payable)}</span>
        </p>
        <button className="btn btn-primary w-full" disabled={busy}>
          {busy ? "Processing…" : "Pay securely"}
        </button>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <p className="text-xs text-muted">
          Payment is confirmed on the server with the payment provider. Returning to a success page is not enough.
        </p>
      </aside>
    </form>
  );
}
