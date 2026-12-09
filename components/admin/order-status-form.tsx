"use client";

import { useRouter } from "next/navigation";

const statuses = [
  "PENDING_PAYMENT",
  "PAID",
  "CONFIRMED",
  "PREPARING",
  "READY_FOR_DISPATCH",
  "READY_FOR_COLLECTION",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

export function OrderStatusForm({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  async function onChange(next: string) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    router.refresh();
  }
  return (
    <select className="mt-4 max-w-sm" defaultValue={status} onChange={(e) => onChange(e.target.value)}>
      {statuses.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </select>
  );
}
