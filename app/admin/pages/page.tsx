import Link from "next/link";
import { PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Custom Page" };

const pages = [
  { title: "Help Center", href: "/help", status: "PUBLISHED" },
  { title: "Track order", href: "/track-order", status: "PUBLISHED" },
  { title: "Sell on Nofiano", href: "/sell", status: "PUBLISHED" },
  { title: "Farm Fresh", href: "/farm-fresh", status: "PUBLISHED" },
  { title: "Branding", href: "/branding", status: "PUBLISHED" },
  { title: "Request Anything", href: "/request", status: "PUBLISHED" },
];

export default function AdminPages() {
  return (
    <div>
      <PageHead title="Custom Page" lede="Storefront pages already live on Nofiano." />
      <div className="grid gap-3 md:grid-cols-2">
        {pages.map((p) => (
          <article key={p.href} className="flex items-center justify-between rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
            <div>
              <h2 className="font-semibold text-[#2b2f33]">{p.title}</h2>
              <p className="mt-1 text-xs text-[#9aa0a6]">{p.href}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={p.status} />
              <Link href={p.href} className="text-sm font-semibold text-brand">
                View
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
