"use client";

import { FormEvent, useState } from "react";
import { formatMoney } from "@/lib/utils";

type Result = {
  reference: string;
  status: string;
  totalPesewas: number;
  createdAt: string;
  items: { name: string; quantity: number }[];
};

export default function TrackOrderPage() {
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/orders/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reference: form.get("reference"),
        email: form.get("email"),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setResult(null);
      setError(json.error || "Order not found");
      return;
    }
    setError(null);
    setResult(json);
  }

  return (
    <div className="container-page max-w-lg py-10">
      <h1 className="text-3xl font-extrabold">Track your order</h1>
      <p className="mt-2 text-sm text-muted">Enter the order number (NF-XXXXXX) and the email used at checkout.</p>
      <form onSubmit={onSubmit} className="card mt-6 space-y-3 p-5">
        <input name="reference" required placeholder="Order number e.g. NF-805787" />
        <input name="email" type="email" required placeholder="Email" />
        <button className="btn btn-primary w-full">Track</button>
        {error && <p className="text-sm text-red-700">{error}</p>}
      </form>
      {result && (
        <div className="card mt-4 p-5">
          <p className="font-bold">{result.reference}</p>
          <p className="mt-1 text-sm">
            Status: <span className="font-semibold">{result.status.replaceAll("_", " ")}</span>
          </p>
          <p className="text-sm text-muted">{formatMoney(result.totalPesewas)}</p>
          <ul className="mt-3 list-disc pl-5 text-sm">
            {result.items.map((i, idx) => (
              <li key={idx}>
                {i.name} × {i.quantity}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
