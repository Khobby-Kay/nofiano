"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Plus, Search, ShoppingBag, User, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "./cart-provider";
import { cn } from "@/lib/utils";

type Tab = {
  href: string;
  label: string;
  match: (p: string) => boolean;
  Icon: LucideIcon;
  featured: boolean;
};

const tabs: Tab[] = [
  { href: "/", label: "Home", match: (p: string) => p === "/", Icon: House, featured: false },
  {
    href: "/shop",
    label: "Shop",
    match: (p: string) =>
      ["/shop", "/flash-sales", "/deals", "/farm-fresh", "/pre-order", "/branding", "/product"].some((s) =>
        p === s || p.startsWith(`${s}/`) || p.startsWith(`${s}?`),
      ) || p.startsWith("/product/"),
    Icon: Search,
    featured: false,
  },
  { href: "/request", label: "Request", match: (p: string) => p.startsWith("/request"), Icon: Plus, featured: true },
  {
    href: "/cart",
    label: "Cart",
    match: (p: string) => p.startsWith("/cart") || p.startsWith("/checkout"),
    Icon: ShoppingBag,
    featured: false,
  },
  {
    href: "/account",
    label: "You",
    match: (p: string) =>
      p.startsWith("/account") || p.startsWith("/login") || p.startsWith("/register") || p.startsWith("/help"),
    Icon: User,
    featured: false,
  },
];

export function TabBar({ signedIn = false }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [keyboard, setKeyboard] = useState(false);
  const youHref = signedIn ? "/account" : "/login";

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    document.documentElement.classList.toggle("ios-standalone", standalone);

    const viewport = window.visualViewport;
    if (!viewport) return;
    const onResize = () => {
      setKeyboard(window.innerHeight - viewport.height > 100);
    };
    viewport.addEventListener("resize", onResize);
    return () => viewport.removeEventListener("resize", onResize);
  }, []);

  if (keyboard) return null;

  return (
    <nav
      className="tab-bar md:hidden"
      aria-label="Primary"
    >
      {tabs.map((tab) => {
        const href = tab.href === "/account" ? youHref : tab.href;
        const active = tab.match(pathname);
        const Icon = tab.Icon;
        return (
          <Link
            key={tab.href}
            href={href}
            className={cn("tab-item", active && "is-active", tab.featured && "is-featured")}
            aria-current={active ? "page" : undefined}
          >
            <span className="tab-icon">
              <Icon
                size={tab.featured ? 22 : 26}
                strokeWidth={active ? 2.4 : 1.7}
                fill={active && (tab.href === "/" || tab.href === "/account") ? "currentColor" : "none"}
              />
              {tab.href === "/cart" && count > 0 && <span className="tab-badge">{count > 9 ? "9+" : count}</span>}
            </span>
            <span className="tab-label">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
