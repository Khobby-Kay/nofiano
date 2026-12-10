"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand";

export default function LoginPage() {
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
    window.location.href = json.role === "CUSTOMER" ? "/account" : "/admin";
  }

  return (
    <div className="container-page max-w-md py-6 md:py-12">
      <div className="card p-6">
        <Logo withTagline />
        <h1 className="mt-6 text-2xl font-extrabold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">Sign in to your account</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input name="email" type="email" required placeholder="Email" />
          <input name="password" type="password" required placeholder="Password" />
          <button className="btn btn-primary w-full">Login</button>
          {error && <p className="text-sm text-red-700">{error}</p>}
        </form>
        <p className="mt-4 text-sm">
          New here?{" "}
          <Link href="/register" className="text-brand">
            Create an account
          </Link>
        </p>
        <p className="mt-4 text-xs text-muted">Demo: ama@nofiano.com or admin@nofiano.com · Nofiano123!</p>
      </div>
    </div>
  );
}
