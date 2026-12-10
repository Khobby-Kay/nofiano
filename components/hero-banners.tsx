"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Slide = {
  href: string;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  light?: boolean;
};

const slides: Slide[] = [
  {
    href: "/request",
    title: "Global Sourcing",
    subtitle: "If it exists, we can get it",
    cta: "Request anything",
    image: "/hero/sourcing.jpg",
  },
  {
    href: "/flash-sales",
    title: "Flash Sales",
    subtitle: "Today only — phones, home and fashion",
    cta: "Shop deals",
    image: "/hero/flash.jpg",
  },
  {
    href: "/shop?category=phones",
    title: "Phones & gadgets",
    subtitle: "Latest smartphones on the Ghana market",
    cta: "Shop phones",
    image: "/hero/phones.jpg",
    light: true,
  },
  {
    href: "/shop?category=fashion",
    title: "Fashion week",
    subtitle: "Looks for now — delivered nationwide",
    cta: "Shop fashion",
    image: "/hero/fashion.jpg",
  },
  {
    href: "/farm-fresh",
    title: "Farm Fresh",
    subtitle: "Chicken, tomatoes, eggs — delivered this week",
    cta: "Order produce",
    image: "/hero/produce.jpg",
  },
];

export function HeroBanners() {
  const [i, setI] = useState(0);
  const startX = useRef(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const slide = slides[i];

  return (
    <div
      className="relative min-h-[220px] overflow-hidden rounded bg-white sm:min-h-[260px] md:min-h-[332px]"
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (dx > 40) setI((n) => (n - 1 + slides.length) % slides.length);
        if (dx < -40) setI((n) => (n + 1) % slides.length);
      }}
    >
      <Image
        src={slide.image}
        alt=""
        fill
        className="object-cover"
        priority
        sizes="(max-width: 768px) 100vw, 70vw"
      />
      <div
        className={
          slide.light
            ? "absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent"
            : "absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent"
        }
      />
      <div
        className={`relative z-10 flex h-full min-h-[220px] flex-col justify-end p-4 pb-9 sm:min-h-[260px] sm:p-6 sm:pb-10 md:min-h-[332px] md:p-10 ${
          slide.light ? "text-ink" : "text-white"
        }`}
      >
        <p className="text-[11px] font-bold uppercase tracking-widest text-brand sm:text-xs">{slide.subtitle}</p>
        <h2 className="mt-1 max-w-[12ch] text-[1.7rem] leading-[0.95] font-extrabold sm:max-w-none sm:text-3xl md:text-5xl">
          {slide.title}
        </h2>
        <Link href={slide.href} className="btn btn-primary mt-3 w-fit px-4 text-sm normal-case sm:mt-4 md:mt-5">
          {slide.cta}
        </Link>
      </div>
      <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className="flex h-6 w-6 items-center justify-center"
          >
            <span
              className={`h-2 w-2 rounded-full ${idx === i ? "bg-brand" : slide.light ? "bg-ink/30" : "bg-white/60"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
