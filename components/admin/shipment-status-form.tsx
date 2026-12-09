"use client";

import { useRouter } from "next/navigation";

export function ShipmentStatusForm({
  id,
  status,
  options,
}: {
  id: string;
  status: string;
  options: string[];
}) {
  const router = useRouter();
  return (
    <select
      className="max-w-xs"
      defaultValue={status}
      onChange={async (e) => {
        await fetch(`/api/admin/shipments/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: e.target.value }),
        });
        router.refresh();
      }}
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}
