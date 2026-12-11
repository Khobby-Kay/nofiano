"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
      }),
    });
    setBusy(false);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json.error || "Could not send. Try WhatsApp or email.");
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card space-y-2 p-4 sm:p-6">
        <h2 className="font-bold">Message sent</h2>
        <p className="text-sm text-muted">We will reply to the email you entered.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-4 sm:p-6">
      <input name="name" placeholder="Name" required autoComplete="name" />
      <input name="email" type="email" placeholder="Email" required autoComplete="email" />
      <textarea name="message" rows={5} placeholder="How can we help?" required minLength={10} />
      <button className="btn btn-primary w-full sm:w-auto" disabled={busy}>
        {busy ? "Sending…" : "Send"}
      </button>
      {error && <p className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
