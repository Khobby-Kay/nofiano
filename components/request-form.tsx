"use client";

import { FormEvent, useState } from "react";

export function RequestForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/requests", { method: "POST", body: form });
    const json = await res.json();
    setBusy(false);
    if (!res.ok) {
      setStatus(json.error || "Could not submit request");
      return;
    }
    setStatus(`Request ${json.reference} received. We'll be in touch.`);
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="customerName" required placeholder="Full name" />
        <input name="email" type="email" required placeholder="Email" />
        <input name="phone" required placeholder="WhatsApp / phone" />
        <input name="productName" required placeholder="Product name" />
      </div>
      <textarea name="description" required rows={4} placeholder="Product description" />
      <div className="grid gap-4 md:grid-cols-2">
        <input name="category" placeholder="Category" />
        <input name="productUrl" placeholder="Product URL or supplier link" />
        <input name="originCountry" placeholder="Preferred country of origin" />
        <input name="quantity" type="number" min={1} defaultValue={1} placeholder="Quantity" />
        <input name="budget" placeholder="Preferred budget (GHS)" />
        <input name="deliveryLocation" required placeholder="Delivery location" />
      </div>
      <input name="imageUrl" placeholder="Image URL (optional)" />
      <textarea name="instructions" rows={3} placeholder="Additional instructions" />
      <button className="btn btn-primary w-full" disabled={busy}>
        {busy ? "Sending…" : "Submit sourcing request"}
      </button>
      {status && <p className="text-sm text-forest">{status}</p>}
    </form>
  );
}
