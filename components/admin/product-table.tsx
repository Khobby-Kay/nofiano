"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Download, Eye, Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { formatDate, formatMoney } from "@/lib/utils";

type Row = {
  id: string;
  name: string;
  slug: string;
  category: string;
  pricePesewas: number;
  quantity: number | null;
  variantCount: number;
  availability: string;
  createdAt: string;
  image?: string | null;
  rating?: number | null;
};

function stars(rating?: number | null) {
  const n = Math.round(rating || 0);
  return "★".repeat(n) + "☆".repeat(Math.max(0, 5 - n));
}

export function ProductTable({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query),
    );
  }, [q, rows]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  async function remove(id: string) {
    if (!confirm("Remove this product from the catalog?")) return;
    setBusy(id);
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) window.location.reload();
    else alert("Could not delete. It may be linked to an order.");
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#2b2f33]">Products</h1>
          <p className="mt-1 text-xs text-[#9aa0a6]">
            Home <span className="text-brand">{" > "}Products</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a href="/admin/products" className="grid h-10 w-10 place-items-center rounded-xl bg-farm text-white" title="Export">
            <Download size={16} />
          </a>
          <Link href="/admin/inventory" className="grid h-10 w-10 place-items-center rounded-xl bg-[#22c55e] text-white" title="Inventory">
            <Lock size={16} />
          </Link>
          <Link href="/admin/products/new" className="grid h-10 w-10 place-items-center rounded-xl bg-[#16a34a] text-white" title="Add product">
            <Plus size={18} />
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-[#eef0f2] bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
          <select
            className="w-auto rounded-lg border-[#e8eaed] py-1.5 text-sm"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            {[10, 25, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          entries per page
        </label>
        <input
          className="max-w-xs"
          placeholder="Search..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#eef0f2] text-[11px] font-bold uppercase tracking-wide text-[#9aa0a6]">
              <th className="py-3 pr-3">Products</th>
              <th className="px-3 py-3">Category</th>
              <th className="px-3 py-3">Price</th>
              <th className="px-3 py-3">Quantity</th>
              <th className="px-3 py-3">Stock</th>
              <th className="px-3 py-3">Created at</th>
              <th className="px-3 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-10 text-center text-sm text-[#9aa0a6]">
                  No products found.
                </td>
              </tr>
            ) : null}
            {slice.map((r) => {
              const variant = r.variantCount > 0;
              const inStock = (r.quantity ?? 0) > 0 || variant;
              return (
                <tr key={r.id} className="border-b border-[#f3f4f6]">
                  <td className="py-4 pr-3">
                    <div className="flex items-center gap-3">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#f7f8f9]">
                        {r.image ? <Image src={r.image} alt="" fill className="object-cover" sizes="48px" /> : null}
                      </span>
                      <span>
                        <Link href={`/admin/products/${r.id}`} className="font-semibold text-[#2b2f33] hover:text-brand">
                          {r.name}
                        </Link>
                        <span className="mt-0.5 block text-[11px] tracking-wide text-[#22c55e]">{stars(r.rating)}</span>
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-[#6b7280]">{r.category}</td>
                  <td className="px-3 py-4 text-[#6b7280]">{variant ? "In Variant" : formatMoney(r.pricePesewas)}</td>
                  <td className="px-3 py-4 text-[#6b7280]">{variant ? "In Variant" : r.quantity ?? 0}</td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${
                        inStock ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#16a34a]" : "border-red-100 bg-red-50 text-red-600"
                      }`}
                    >
                      {variant ? "In Variant" : inStock ? "In stock" : "Out of stock"}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-[#6b7280]">{formatDate(r.createdAt)}</td>
                  <td className="px-3 py-4">
                    <div className="flex justify-end gap-1.5">
                      <Link href={`/admin/products/${r.id}`} className="grid h-8 w-8 place-items-center rounded-lg bg-[#f97316] text-white" title="View in admin">
                        <Eye size={14} />
                      </Link>
                      <Link href={`/admin/products/${r.id}/edit`} className="grid h-8 w-8 place-items-center rounded-lg bg-[#22d3ee] text-white" title="Edit">
                        <Pencil size={14} />
                      </Link>
                      <button
                        type="button"
                        disabled={busy === r.id}
                        onClick={() => remove(r.id)}
                        className="grid h-8 w-8 place-items-center rounded-lg bg-[#fb7185] text-white"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-[#9aa0a6]">
        <p>
          Showing {filtered.length ? (page - 1) * perPage + 1 : 0} to {Math.min(page * perPage, filtered.length)} of {filtered.length}
        </p>
        <div className="flex gap-1">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-8 min-w-8 rounded-lg px-2 ${n === page ? "bg-brand text-white" : "hover:bg-[#f7f8f9]"}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
