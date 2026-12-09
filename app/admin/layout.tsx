import Link from "next/link";
import { redirect } from "next/navigation";
import { canAccessAdmin, getSession } from "@/lib/auth";
import { Logo } from "@/components/brand";
import { KaytechCredit } from "@/components/kaytech-credit";

const links = [
  ["Overview", "/admin"],
  ["Products", "/admin/products"],
  ["Orders", "/admin/orders"],
  ["Shipments", "/admin/shipments"],
  ["Farm Fresh", "/admin/farm"],
  ["Sourcing", "/admin/requests"],
  ["Payments", "/admin/payments"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || !canAccessAdmin(session.role)) redirect("/login");

  return (
    <div className="min-h-dvh bg-page">
      <aside className="fixed inset-y-0 left-0 hidden w-60 bg-white p-5 shadow-sm md:block">
        <Logo />
        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-brand">Operations</p>
        <nav className="mt-8 grid gap-1 text-sm">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded px-2 py-2 hover:bg-sand hover:text-brand">
              {label}
            </Link>
          ))}
          <Link href="/" className="mt-6 px-2 text-brand">
            View store
          </Link>
        </nav>
      </aside>
      <div className="md:pl-60">
        <header className="border-b border-line bg-white px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-6 md:py-4 md:pt-4">
          <div className="flex items-center justify-between">
            <p className="text-sm">
              {session.name} · {session.role.replaceAll("_", " ")}
            </p>
            <form action="/api/auth/logout" method="post">
              <button className="text-sm text-brand">Sign out</button>
            </form>
          </div>
          <nav className="h-scroll mt-3 -mx-4 px-4 md:hidden">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="shrink-0 rounded-full bg-sand px-3 py-2 text-sm">
                {label}
              </Link>
            ))}
            <Link href="/" className="shrink-0 rounded-full bg-[#feefde] px-3 py-2 text-sm text-brand">
              Store
            </Link>
          </nav>
        </header>
        <div className="p-4 md:p-6">{children}</div>
        <KaytechCredit className="px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-muted md:px-6 md:pb-6" />
      </div>
    </div>
  );
}
