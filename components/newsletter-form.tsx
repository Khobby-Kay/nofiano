"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), type: "newsletter" }),
    });
    setDone(true);
  }

  if (done) {
    return <p className="text-sm text-brand">You&apos;re on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full min-w-0 max-w-md">
      <input
        name="email"
        type="email"
        required
        inputMode="email"
        autoComplete="email"
        placeholder="Email address"
        className="min-w-0 flex-1 rounded-r-none border-0 bg-white text-ink"
      />
      <button className="btn btn-primary shrink-0 rounded-l-none px-4 whitespace-nowrap" type="submit">
        Subscribe
      </button>
    </form>
  );
}
