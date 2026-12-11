"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthDivider, GoogleSignIn, googleAuthError } from "@/components/google-sign-in";

function loginDest(next: string | undefined, role: string) {
  if (role !== "CUSTOMER") return "/admin";
  if (next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/admin")) {
    return next;
  }
  return "/account";
}

function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next") || undefined;
  const [error, setError] = useState<string | null>(googleAuthError(params.get("error")));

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
    window.location.href = loginDest(next, json.role);
  }

  const registerHref = next ? `/register?next=${encodeURIComponent(next)}` : "/register";

  return (
    <div className="container-page max-w-md py-5 md:py-12">
      <div className="card p-4 sm:p-6">
        <h1 className="text-xl font-extrabold sm:text-2xl">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">Sign in to your account</p>
        <div className="mt-5 space-y-4">
          <GoogleSignIn next={next} />
          <AuthDivider />
          <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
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
              name="password"
              type="password"
              required
              placeholder="Password"
              autoComplete="current-password"
              enterKeyHint="go"
            />
            <button className="btn btn-primary w-full">Login</button>
            {error && <p className="text-sm text-red-700">{error}</p>}
          </form>
        </div>
        <p className="mt-4 text-sm">
          New here?{" "}
          <Link href={registerHref} className="font-semibold text-brand">
            Create an account
          </Link>
        </p>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Demo: ama@nofiano.com or admin@nofiano.com · Nofiano123!
        </p>
      </div>
    </div>
  );
}

function LoginFallback() {
  return (
    <div className="container-page max-w-md py-5 md:py-12">
      <div className="card min-h-72 p-4 sm:p-6" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
