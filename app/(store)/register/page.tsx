"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        password: form.get("password"),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error);
      return;
    }
    window.location.href = "/account";
  }

  return (
    <div className="container-page max-w-md py-8 md:py-12">
      <div className="card p-6">
        <Logo withTagline />
        <h1 className="mt-6 text-2xl font-extrabold">Create your Nofiano account</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input name="name" required placeholder="Full name" />
          <input name="email" type="email" required placeholder="Email" />
          <input name="phone" placeholder="Phone" />
          <input name="password" type="password" required minLength={8} placeholder="Password" />
          <button className="btn btn-primary w-full">Create account</button>
          {error && <p className="text-sm text-red-700">{error}</p>}
        </form>
        <p className="mt-4 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-brand">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
