"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Gift,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  MonitorSmartphone,
  Settings,
  ShoppingBag,
  Tractor,
  Users,
  UserCog,
  Wallet,
} from "lucide-react";
import { KaytechCredit } from "@/components/kaytech-credit";
import { cn } from "@/lib/utils";

type Notice = { id: string; title: string; href: string; action?: boolean };
type Leaf = { href: string; label: string; perm: string };
type NavNode =
  | { type: "link"; href: string; label: string; perm: string; icon: typeof LayoutDashboard; exact?: boolean }
  | { type: "group"; id: string; label: string; icon: typeof LayoutDashboard; perm: string; children: Leaf[] };

const NAV: NavNode[] = [
  { type: "link", href: "/admin", label: "Dashboard", perm: "*", icon: LayoutDashboard, exact: true },
  { type: "link", href: "/admin/themes", label: "Themes", perm: "*", icon: LayoutTemplate },
  { type: "link", href: "/admin/staff", label: "Staff", perm: "*", icon: UserCog },
  { type: "link", href: "/admin/pos", label: "Pos", perm: "products", icon: MonitorSmartphone },
  {
    type: "group",
    id: "shop",
    label: "Shop",
    icon: ShoppingBag,
    perm: "products",
    children: [
      { href: "/admin/products", label: "Products", perm: "products" },
      { href: "/admin/categories", label: "Product Category", perm: "categories" },
      { href: "/admin/tax", label: "Product Tax", perm: "products" },
      { href: "/admin/coupons", label: "Product Coupon", perm: "products" },
      { href: "/admin/subscribers", label: "Subscriber", perm: "customers" },
      { href: "/admin/shipping", label: "Shipping", perm: "products" },
      { href: "/admin/pages", label: "Custom Page", perm: "*" },
      { href: "/admin/blog", label: "Blog", perm: "*" },
      { href: "/admin/testimonials", label: "Testimonial", perm: "*" },
    ],
  },
  { type: "link", href: "/admin/customers", label: "Customers", perm: "customers", icon: Users },
  { type: "link", href: "/admin/plans", label: "Plans", perm: "*", icon: Wallet },
  { type: "link", href: "/admin/referral", label: "Referral Program", perm: "*", icon: Gift },
  {
    type: "group",
    id: "ops",
    label: "Operations",
    icon: Tractor,
    perm: "farm",
    children: [
      { href: "/admin/farm", label: "Farm Fresh", perm: "farm" },
      { href: "/admin/inventory", label: "Inventory", perm: "inventory" },
      { href: "/admin/orders", label: "Orders", perm: "orders" },
      { href: "/admin/shipments", label: "Shipments", perm: "shipments" },
      { href: "/admin/requests", label: "Sourcing", perm: "requests" },
      { href: "/admin/payments", label: "Payments", perm: "payments" },
    ],
  },
  { type: "link", href: "/admin/settings", label: "Store Settings", perm: "*", icon: Settings },
];

function can(perms: string[], perm: string) {
  return perms.includes("*") || perm === "*" || perms.includes(perm);
}

function pathActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  user,
  perms,
  notices,
  badges,
  children,
}: {
  user: { name: string; email: string; role: string };
  perms: string[];
  notices: Notice[];
  badges: Record<string, number>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);
  const [menu, setMenu] = useState<"user" | "bell" | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ shop: true, ops: false });
  const unread = notices.filter((n) => n.action).length;

  useEffect(() => {
    if (window.innerWidth < 1024) setOpen(false);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-desk-menu]")) setMenu(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    for (const node of NAV) {
      if (node.type === "group" && node.children.some((c) => pathActive(pathname, c.href))) {
        setExpanded((e) => ({ ...e, [node.id]: true }));
      }
    }
  }, [pathname]);

  return (
    <div className="admin-desk min-h-dvh bg-[#f4f6f8] text-[#3d3d3d]">
      {open ? <div className="fixed inset-0 z-30 bg-black/20 lg:hidden" onClick={() => setOpen(false)} /> : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-[#eef0f2] bg-white transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full lg:w-0 lg:overflow-hidden lg:translate-x-0",
        )}
      >
        <div className="px-5 pb-3 pt-5">
          <Link href="/admin" className="block">
            <span className="text-[22px] font-extrabold lowercase leading-none tracking-tight text-brand">nofiano</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9aa0a6]">
              Powered by Kaytech Africa
            </span>
          </Link>
          <p className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#fff3e8] px-3 py-1 text-xs font-semibold text-brand">
            Hi, {user.name.split(" ")[0]}!
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {NAV.filter((node) => can(perms, node.perm) || (node.type === "group" && node.children.some((c) => can(perms, c.perm)))).map(
            (node) => {
              if (node.type === "link") {
                const Icon = node.icon;
                const active = pathActive(pathname, node.href, node.exact);
                const count = badges[node.href] || 0;
                return (
                  <Link
                    key={node.href}
                    href={node.href}
                    onClick={() => window.innerWidth < 1024 && setOpen(false)}
                    className={cn(
                      "mb-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium",
                      active ? "bg-brand text-white shadow-sm" : "text-[#5c6166] hover:bg-[#f7f8f9]",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {node.label}
                    </span>
                    {count > 0 ? (
                      <span className={cn("rounded-full px-1.5 text-[10px] font-bold", active ? "bg-white text-brand" : "bg-brand text-white")}>
                        {count}
                      </span>
                    ) : null}
                  </Link>
                );
              }

              const children = node.children.filter((c) => can(perms, c.perm));
              if (!children.length) return null;
              const groupActive = children.some((c) => pathActive(pathname, c.href));
              const isOpen = expanded[node.id] ?? groupActive;
              const Icon = node.icon;
              return (
                <div key={node.id} className="mb-1">
                  <button
                    type="button"
                    onClick={() => setExpanded((e) => ({ ...e, [node.id]: !isOpen }))}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium",
                      groupActive ? "bg-brand text-white" : "text-[#5c6166] hover:bg-[#f7f8f9]",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {node.label}
                    </span>
                    {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                  {isOpen ? (
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-[#eef0f2] pl-3">
                      {children.map((child) => {
                        const active = pathActive(pathname, child.href);
                        const count = badges[child.href] || 0;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => window.innerWidth < 1024 && setOpen(false)}
                            className={cn(
                              "flex items-center justify-between rounded-lg px-2 py-2 text-[13px]",
                              active ? "font-semibold text-brand" : "text-[#6b7280] hover:text-ink",
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <span className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-brand" : "bg-[#cfd3d7]")} />
                              {child.label}
                            </span>
                            {count > 0 ? <span className="text-[10px] font-bold text-brand">{count}</span> : null}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            },
          )}
        </nav>
        <div className="border-t border-[#eef0f2] px-4 py-4">
          <KaytechCredit className="text-[11px] text-[#9aa0a6]" />
        </div>
      </aside>

      <div className={cn("transition-all duration-300", open ? "lg:ml-[260px]" : "lg:ml-0")}>
        <header className="sticky top-0 z-30 border-b border-[#eef0f2] bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 lg:px-7">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl text-[#5c6166] hover:bg-[#f7f8f9]"
              aria-label="Toggle menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="ml-auto flex items-center gap-2 text-sm">
              <Link href="/admin/products/new" className="hidden rounded-full border border-[#e8eaed] px-3 py-1.5 font-medium text-[#5c6166] hover:bg-[#f7f8f9] sm:inline">
                + Create New Store
              </Link>
              <span className="hidden items-center gap-1 rounded-full bg-[#fff3e8] px-3 py-1.5 text-xs font-semibold text-brand sm:inline-flex">
                Nofiano Store
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-[#e8eaed] px-3 py-1.5 text-xs text-[#5c6166] sm:inline-flex">
                <Globe size={12} /> English
              </span>
              <div className="relative" data-desk-menu>
                <button
                  type="button"
                  onClick={() => setMenu(menu === "bell" ? null : "bell")}
                  className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-[#f7f8f9]"
                >
                  <Bell className="h-5 w-5" />
                  {unread > 0 ? (
                    <span className="absolute right-1.5 top-1.5 min-w-4 rounded-full bg-brand px-1 text-center text-[10px] font-bold leading-4 text-white">
                      {unread > 9 ? "9+" : unread}
                    </span>
                  ) : null}
                </button>
                {menu === "bell" ? (
                  <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-[#eef0f2] bg-white shadow-lg">
                    <div className="border-b border-[#eef0f2] px-4 py-3">
                      <p className="text-sm font-semibold">Notifications</p>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notices.length ? (
                        notices.map((item) => (
                          <Link key={item.id} href={item.href} className="block border-b border-[#eef0f2] px-4 py-3 hover:bg-[#f7f8f9]" onClick={() => setMenu(null)}>
                            <p className="text-sm">{item.title}</p>
                          </Link>
                        ))
                      ) : (
                        <p className="px-4 py-6 text-sm text-muted">You are caught up.</p>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="relative" data-desk-menu>
                <button
                  type="button"
                  onClick={() => setMenu(menu === "user" ? null : "user")}
                  className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-white"
                >
                  {user.name.slice(0, 1)}
                </button>
                {menu === "user" ? (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#eef0f2] bg-white p-2 shadow-lg">
                    <p className="px-3 py-2 text-xs text-muted">{user.email}</p>
                    <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f8f9]" onClick={() => setMenu(null)}>
                      <ExternalLink size={14} /> View store
                    </Link>
                    <form action="/api/auth/logout" method="post">
                      <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f8f9]">
                        <LogOut size={14} /> Sign out
                      </button>
                    </form>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </header>
        <div className="p-4 lg:p-7">{children}</div>
      </div>
    </div>
  );
}
