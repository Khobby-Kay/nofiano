"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CompleteInner() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");
  const [state, setState] = useState<"loading" | "ok" | "fail">("loading");

  useEffect(() => {
    if (!reference) {
      setState("fail");
      return;
    }
    fetch("/api/payments/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference }),
    }).then(async (res) => {
      setState(res.ok ? "ok" : "fail");
    });
  }, [reference]);

  return (
    <div className="container-page py-20 text-center">
      {state === "loading" && <p>Confirming payment with the provider…</p>}
      {state === "ok" && (
        <>
          <h1 className="text-2xl font-extrabold md:text-5xl">Payment confirmed</h1>
          <p className="mt-4 text-muted">Your order is in. Track it from your account.</p>
          <Link href="/account/orders" className="btn btn-primary mt-6">
            View orders
          </Link>
        </>
      )}
      {state === "fail" && (
        <>
          <h1 className="text-2xl font-extrabold md:text-5xl">We could not confirm payment</h1>
          <p className="mt-4 text-muted">
            If money left your wallet, wait for the webhook or contact support with the reference.
          </p>
          <Link href="/contact" className="btn btn-ghost mt-6">
            Contact us
          </Link>
        </>
      )}
    </div>
  );
}

export default function CheckoutCompletePage() {
  return (
    <Suspense>
      <CompleteInner />
    </Suspense>
  );
}
