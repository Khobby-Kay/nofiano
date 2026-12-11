"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthDivider, GoogleSignIn } from "@/components/google-sign-in";

function RegisterForm() {
  const params = useSearchParams();
  const next = params.get("next") || undefined;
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
    const dest =
      next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/admin")
        ? next
        : "/account";
    window.location.href = dest;
  }

  const loginHref = next ? `/login?next=${encodeURIComponent(next)}` : "/login";

  return (
    <div className="container-page max-w-md py-5 md:py-12">
      <div className="card p-4 sm:p-6">
        <h1 className="text-xl font-extrabold sm:text-2xl">Create your Nofiano account</h1>
        <p className="mt-1 text-sm text-muted">Save orders, addresses and checkout faster.</p>
        <div className="mt-5 space-y-4">
          <GoogleSignIn next={next} />
          <AuthDivider />
          <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
            <input name="name" required placeholder="Full name" autoComplete="name" enterKeyHint="next" />
            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              inputMode="email"
              enterKeyHint="next"
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
            />
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="Password (8+ characters)"
              autoComplete="new-password"
              enterKeyHint="go"
            />
            <button className="btn btn-primary w-full">Create account</button>
            {error && <p className="text-sm text-red-700">{error}</p>}
          </form>
        </div>
        <p className="mt-4 text-sm">
          Already have an account?{" "}
          <Link href={loginHref} className="font-semibold text-brand">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

function RegisterFallback() {
  return (
    <div className="container-page max-w-md py-5 md:py-12">
      <div className="card min-h-80 p-4 sm:p-6" />
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterFallback />}>
      <RegisterForm />
    </Suspense>
  );
}
