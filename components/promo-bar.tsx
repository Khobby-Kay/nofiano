import Link from "next/link";

export function PromoBar() {
  return (
    <div className="grid grid-cols-1 text-[11px] font-extrabold text-white sm:grid-cols-2 sm:text-xs">
      <Link
        href="/flash-sales"
        className="bg-brand px-3 py-1.5 text-center sm:px-4 sm:text-left"
      >
        Nofiano Sale · Shop phones, fashion and home
      </Link>
      <Link
        href="/request"
        className="bg-ink px-3 py-1.5 text-center sm:px-4 sm:text-right"
      >
        Global Sourcing · Request anything
      </Link>
    </div>
  );
}
