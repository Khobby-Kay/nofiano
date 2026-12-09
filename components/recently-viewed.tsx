"use client";

import { useEffect } from "react";

const KEY = "nofiano-recent";

export function trackView(slug: string) {
  try {
    const raw = localStorage.getItem(KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const next = [slug, ...list.filter((s) => s !== slug)].slice(0, 12);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export function RecentlyViewedTracker({ slug }: { slug: string }) {
  useEffect(() => {
    trackView(slug);
  }, [slug]);
  return null;
}
