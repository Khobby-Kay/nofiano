"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    href: "/flash-sales",
    title: "Flash Sales",
    subtitle: "Today only — phones, home and fashion",
    cta: "Shop deals",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&q=80",
  },
  {
    href: "/branding",
    title: "Branded merch",
    subtitle: "Shirts, cups and print — screen, DTG, embroidery",
    cta: "Start branding",
    image: "https://images.unsplash.com/photo-1523381295812-3d2686fc2497?auto=format&fit=crop&w=1400&q=80",
  },
  {
    href: "/farm-fresh",
    title: "Farm Fresh",
    subtitle: "Chicken, tomatoes, eggs — delivered this week",
    cta: "Order produce",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80",
  },
  {
    href: "/pre-order",
    title: "Next shipment",
    subtitle: "Reserve appliances before they land in Accra",
    cta: "Pre-order now",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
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
      className="relative min-h-[200px] overflow-hidden rounded bg-ink sm:min-h-[260px] md:min-h-[332px]"
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (dx > 40) setI((n) => (n - 1 + slides.length) % slides.length);
        if (dx < -40) setI((n) => (n + 1) % slides.length);
      }}
    >
      <Image src={slide.image} alt="" fill className="object-cover opacity-70" priority sizes="(max-width: 768px) 100vw, 70vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-ink/20" />
      <div className="relative z-10 flex h-full min-h-[200px] flex-col justify-end p-4 text-white sm:min-h-[260px] sm:p-6 md:min-h-[332px] md:p-10">
        <p className="text-[11px] font-bold uppercase tracking-widest text-brand sm:text-xs">{slide.subtitle}</p>
        <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl md:text-5xl">{slide.title}</h2>
        <Link href={slide.href} className="btn btn-primary mt-4 w-fit normal-case md:mt-5">
          {slide.cta}
        </Link>
      </div>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2 w-2 rounded-full ${idx === i ? "bg-brand" : "bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}
