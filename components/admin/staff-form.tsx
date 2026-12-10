"use client";

import { FormEvent, useState } from "react";
import { Plus, X } from "lucide-react";
import { roleLabel, STAFF_ROLES } from "@/lib/roles";

export function StaffForm() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const json = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(json.error || "Could not add staff.");
      return;
    }
    window.location.reload();
  }

  return (
    <div className="mb-5">
      {!open ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#22c55e] px-4 text-sm font-semibold text-white"
          >
            <Plus size={16} /> Add Staff
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-[#2b2f33]">Add Staff</h2>
            <button type="button" onClick={() => setOpen(false)} className="text-[#9aa0a6]" aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
            <input name="name" required placeholder="Full name" autoComplete="name" />
            <input name="email" type="email" required placeholder="Work email" autoComplete="off" />
            <input name="phone" placeholder="Phone" autoComplete="tel" />
            <input name="whatsapp" placeholder="WhatsApp (optional)" />
            <select name="role" defaultValue="STORE_MANAGER">
              {STAFF_ROLES.map((role) => (
                <option key={role} value={role}>
                  {roleLabel(role)}
                </option>
              ))}
            </select>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="Temporary password (min 8)"
              autoComplete="new-password"
            />
            <div className="md:col-span-2">
              <button disabled={busy} className="btn btn-primary h-11 min-h-0 w-fit rounded-xl">
                {busy ? "Saving..." : "Create staff login"}
              </button>
              {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
