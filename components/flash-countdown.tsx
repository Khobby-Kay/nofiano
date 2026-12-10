"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0"));
}

export function FlashCountdown({ endIso }: { endIso: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const [h, m, s] = parts(now == null ? 0 : new Date(endIso).getTime() - now);

  return (
    <div className="flex items-center gap-0.5 text-[11px] font-bold sm:gap-1 sm:text-sm">
      <span className="rounded bg-white px-1 py-0.5 text-brand sm:px-1.5">{now == null ? "--" : `${h}h`}</span>
      <span>:</span>
      <span className="rounded bg-white px-1 py-0.5 text-brand sm:px-1.5">{now == null ? "--" : `${m}m`}</span>
      <span>:</span>
      <span className="rounded bg-white px-1 py-0.5 text-brand sm:px-1.5">{now == null ? "--" : `${s}s`}</span>
    </div>
  );
}
