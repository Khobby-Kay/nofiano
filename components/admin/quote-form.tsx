"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";

export function QuoteForm({ id }: { id: string }) {
  const router = useRouter();
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    await fetch(`/api/admin/requests/${id}/quote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productCost: form.get("productCost"),
        sourcingFee: form.get("sourcingFee"),
        shipping: form.get("shipping"),
        notes: form.get("notes"),
      }),
    });
    router.refresh();
  }
  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-2 md:grid-cols-4">
      <input name="productCost" type="number" step="0.01" placeholder="Product GHS" required />
      <input name="sourcingFee" type="number" step="0.01" placeholder="Fee GHS" required />
      <input name="shipping" type="number" step="0.01" placeholder="Shipping GHS" required />
      <button className="btn btn-primary">Send quote</button>
    </form>
  );
}
