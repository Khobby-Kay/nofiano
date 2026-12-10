"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { KaytechCredit } from "@/components/kaytech-credit";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error);
      return;
    }
    if (json.role === "CUSTOMER") {
      window.location.href = "/account";
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <div className="grid min-h-dvh place-items-center bg-[#f4f6f8] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#eef0f2] bg-white p-8 shadow-sm">
        <p className="text-[22px] font-extrabold lowercase tracking-tight text-brand">nofiano</p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9aa0a6]">
          Powered by Kaytech Africa
        </p>
        <h1 className="mt-6 text-2xl font-semibold text-[#2b2f33]">Seller Center</h1>
        <p className="mt-1 text-sm text-[#6b7280]">Sign in to manage products, orders and Farm Fresh.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input name="email" type="email" required placeholder="Work email" autoComplete="username" />
          <input name="password" type="password" required placeholder="Password" autoComplete="current-password" />
          <button className="btn btn-primary w-full rounded-xl">Login</button>
          {error && <p className="text-sm text-red-700">{error}</p>}
        </form>
        <p className="mt-4 text-xs text-[#9aa0a6]">Demo: admin@nofiano.com · Nofiano123!</p>
        <Link href="/" className="mt-4 inline-block text-sm font-semibold text-brand">
          Back to store
        </Link>
        <KaytechCredit className="mt-6 text-xs text-[#9aa0a6]" />
      </div>
    </div>
  );
}
