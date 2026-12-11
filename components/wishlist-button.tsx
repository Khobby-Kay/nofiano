"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export function WishlistButton({ productId }: { productId: string }) {
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState("");

  async function toggle() {
    const res = await fetch("/api/account/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    if (res.status === 401) {
      const next = `${window.location.pathname}${window.location.search}`;
      window.location.href = `/login?next=${encodeURIComponent(next)}`;
      return;
    }
    const json = await res.json();
    setSaved(Boolean(json.saved));
    setMsg(json.saved ? "Saved" : "Removed");
    setTimeout(() => setMsg(""), 1200);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-brand"
      aria-label="Save item"
    >
      <Heart size={16} className={saved ? "fill-brand text-brand" : ""} />
      {msg || "Save"}
    </button>
  );
}
