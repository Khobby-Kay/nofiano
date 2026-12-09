import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-1.5", className)} aria-label="Nofiano home">
      <span
        className={cn(
          "text-[26px] font-extrabold leading-none tracking-tight lowercase",
          light ? "text-white" : "text-brand",
        )}
      >
        nofiano
      </span>
    </Link>
  );
}
