"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Tone = "brand" | "ink" | "farm";

type Slide = {
  href: string;
  brand: string;
  kicker: string;
  title: string;
  offer?: string;
  fine?: string;
  cta: string;
  image: string;
  tone: Tone;
  focus?: string;
};

const slides: Slide[] = [
  {
    href: "/shop?category=fashion",
    brand: "Nofiano",
    kicker: "Fashion",
    title: "New looks this week",
    offer: "Up to 40% off",
    fine: "Delivered nationwide · T&Cs apply",
    cta: "Shop now",
    image: "/hero/fashion-people.jpg",
    tone: "brand",
    focus: "object-[center_20%]",
  },
  {
    href: "/request",
    brand: "Nofiano",
    kicker: "Global Sourcing",
    title: "If it exists, we can get it",
    offer: "Quoted before you pay",
    fine: "Product, fee and shipping on one quote",
    cta: "Request now",
    image: "/hero/sourcing.jpg",
    tone: "ink",
    focus: "object-center",
  },
  {
    href: "/flash-sales",
    brand: "Nofiano",
    kicker: "Flash Sales",
    title: "Today only deals",
    offer: "Phones, home, fashion",
    fine: "While stocks last",
    cta: "Shop deals",
    image: "/hero/flash.jpg",
    tone: "brand",
    focus: "object-center",
  },
  {
    href: "/shop?category=phones",
    brand: "Nofiano",
    kicker: "Phones",
    title: "Latest gadgets in Ghana",
    offer: "Pay with MoMo",
    fine: "Accra, Kumasi and beyond",
    cta: "Shop phones",
    image: "/hero/phones.jpg",
    tone: "ink",
    focus: "object-center",
  },
  {
    href: "/farm-fresh",
    brand: "Nofiano",
    kicker: "Farm Fresh",
    title: "From farm to your kitchen",
    offer: "Chicken, eggs, tomatoes",
    fine: "Packed this week",
    cta: "Order produce",
    image: "/hero/produce.jpg",
    tone: "farm",
    focus: "object-center",
  },
];

const panel: Record<Tone, string> = {
  brand: "bg-brand",
  ink: "bg-ink",
  farm: "bg-farm",
};

const INTERVAL = 5500;

export function HeroBanners() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  const slide = slides[i];

  return (
    <div
      className="relative overflow-hidden rounded bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (dx > 40) setI((n) => (n - 1 + slides.length) % slides.length);
        if (dx < -40) setI((n) => (n + 1) % slides.length);
      }}
    >
      <div className="grid grid-cols-[1.2fr_0.9fr] sm:grid-cols-2">
        <div
          className={cn(
            "relative z-10 flex min-h-[210px] flex-col justify-center px-4 py-5 text-white sm:min-h-[260px] sm:px-8 md:min-h-[332px] md:px-10",
            panel[slide.tone],
          )}
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] sm:text-xs">{slide.brand}</p>
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 sm:text-xs">{slide.kicker}</p>
          <h2 className="mt-1 text-[1.55rem] leading-[0.95] font-extrabold sm:text-4xl md:text-[2.75rem] md:leading-[0.95]">
            {slide.title}
          </h2>
          {slide.offer ? <p className="mt-3 text-xs font-semibold text-white/90">{slide.offer}</p> : null}
          {slide.fine ? <p className="mt-1 text-[10px] text-white/65 sm:text-[11px]">{slide.fine}</p> : null}
          <Link
            href={slide.href}
            className="mt-3 inline-flex w-fit items-center gap-1 text-sm font-bold underline decoration-white/70 underline-offset-4 sm:mt-4"
          >
            {slide.cta} →
          </Link>
          <span
            className={cn(
              "pointer-events-none absolute inset-y-0 right-0 hidden w-14 translate-x-1/2 skew-x-[-18deg] sm:block",
              panel[slide.tone],
            )}
          />
        </div>
        <div className="relative min-h-[210px] sm:min-h-[260px] md:min-h-[332px]">
          <Image
            key={slide.image}
            src={slide.image}
            alt=""
            fill
            className={cn("object-cover", slide.focus ?? "object-center")}
            priority
            sizes="(max-width: 768px) 50vw, 50vw"
          />
        </div>
      </div>
      <p className="pointer-events-none absolute bottom-3 left-4 z-10 text-[10px] font-semibold tracking-[0.18em] text-white/55 sm:left-6">
        {String(i + 1).padStart(2, "0")}
        <span className="mx-1 text-white/30">/</span>
        {String(slides.length).padStart(2, "0")}
      </p>
    </div>
  );
}
