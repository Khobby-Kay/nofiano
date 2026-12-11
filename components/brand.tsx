import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const BRAND = {
  name: "Nofiano",
  tagline: "Global Sourcing",
  orange: "#FF7D24",
  navy: "#0F182C",
};

export const CONTACT = {
  email: "info@nofiano.com",
  phone: "05444922619",
  phoneDisplay: "054 449 22619",
  telHref: "tel:+2335444922619",
  whatsappHref: "https://wa.me/2335444922619",
};

export function NofianoMark({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const stroke = light ? "#ffffff" : BRAND.navy;
  return (
    <svg
      viewBox="0 0 124 60"
      className={cn("h-[1.2em] w-auto shrink-0", className)}
      aria-hidden
      fill="none"
    >
      <circle cx="34" cy="24" r="20.5" fill={BRAND.orange} />
      <circle cx="90" cy="36" r="20.5" fill={BRAND.orange} />
      <path
        d="M62 30C62 14.2 50.6 7 34 7C17.2 7 8 16.8 8 30C8 43.2 17.2 53 34 53C50.6 53 62 45.8 62 30C62 14.2 73.4 7 90 7C106.8 7 116 16.8 116 30C116 43.2 106.8 53 90 53C73.4 53 62 45.8 62 30Z"
        stroke={stroke}
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  light = false,
  markOnly = false,
  withTagline = false,
  compact = false,
  href = "/",
}: {
  className?: string;
  light?: boolean;
  markOnly?: boolean;
  withTagline?: boolean;
  compact?: boolean;
  href?: string;
}) {
  return (
    <Link href={href} className={cn("inline-flex min-w-0 flex-col items-start gap-1", className)} aria-label="Nofiano home">
      <span className={cn("flex items-center", compact ? "gap-1.5" : "gap-2")}>
        {markOnly ? null : (
          <span
            className={cn(
              "font-extrabold uppercase leading-none tracking-[-0.05em]",
              compact ? "text-[17px]" : "text-[22px] md:text-[24px]",
              light ? "text-white" : "text-[#0F182C]",
            )}
          >
            NOFIANO
          </span>
        )}
        {light ? (
          <NofianoMark light className={compact ? "h-5" : "h-7 md:h-8"} />
        ) : (
          <Image
            src="/brand/mark.png"
            alt=""
            width={124}
            height={60}
            className={cn("w-auto", compact ? "h-5" : "h-7 md:h-8")}
          />
        )}
      </span>
      {withTagline ? (
        <span
          className={cn(
            "text-[11px] font-bold tracking-wide",
            light ? "text-white/70" : "text-[#0F182C]/70",
          )}
        >
          {BRAND.tagline}
        </span>
      ) : null}
    </Link>
  );
}
