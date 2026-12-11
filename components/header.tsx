"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  HelpCircle,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { CONTACT, Logo } from "./brand";
import { useCart } from "./cart-provider";

const topLinks = [
  ["Sell on Nofiano", "/sell"],
  ["Nofiano Pay", "/help#payments"],
  ["Farm Fresh", "/farm-fresh"],
  ["Pre-Order", "/pre-order"],
  ["Branding", "/branding"],
];

const cats = [
  ["Phones & Tablets", "/shop?category=phones"],
  ["Electronics", "/shop?category=electronics"],
  ["Home & Appliances", "/shop?category=home-appliances"],
  ["Fashion", "/shop?category=fashion"],
  ["Beauty", "/shop?category=beauty"],
  ["Kitchen", "/shop?category=kitchen"],
  ["Computing", "/shop?category=computing"],
  ["Supermarket", "/shop?category=supermarket"],
  ["Office", "/shop?category=office"],
  ["Farm Fresh", "/farm-fresh"],
  ["Branding & Print", "/branding"],
  ["Request Anything", "/request"],
];

export function Header({ userName }: { userName?: string | null }) {
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const isAuth = pathname === "/login" || pathname === "/register";

  function search(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
    setOpen(false);
  }

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="hidden bg-white text-[12px] text-muted md:block">
        <div className="container-page flex items-center justify-end gap-5 py-1.5">
          {topLinks.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-brand">
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-b border-black/5 bg-white/80 backdrop-blur-xl md:bg-white md:shadow-sm">
        <div className="flex items-center gap-1 px-2 py-1.5 md:hidden">
          <button
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full active:bg-sand"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <Logo compact className="min-w-0 flex-1 items-center" />
          <Link
            href="/cart"
            className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full active:bg-sand"
            aria-label="Cart"
          >
            <ShoppingCart size={22} />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Link>
        </div>
        {!isAuth && (
          <form onSubmit={search} className="px-3 pb-2 md:hidden">
            <label className="mobile-search">
              <Search size={16} className="text-muted" />
              <input
                name="q"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search Nofiano"
                enterKeyHint="search"
                autoCapitalize="none"
                autoCorrect="off"
                autoComplete="off"
              />
            </label>
          </form>
        )}

        <div className="container-page hidden items-center gap-4 py-3 md:flex">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <Logo />
          <form onSubmit={search} className="flex flex-1">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, brands and categories"
              className="rounded-r-none border-r-0"
            />
            <button className="btn btn-primary rounded-l-none px-6" type="submit">
              Search
            </button>
          </form>
          <div className="relative ml-auto">
            <button
              className="flex items-center gap-1.5 px-2 py-1 text-sm hover:text-brand"
              onClick={() => {
                setAccountOpen((v) => !v);
                setHelpOpen(false);
              }}
            >
              <User size={18} />
              <span>{userName ? userName.split(" ")[0] : "Account"}</span>
              <ChevronDown size={14} />
            </button>
            {accountOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 w-52 rounded bg-white p-2 shadow-lg">
                {!userName && (
                  <Link
                    href={isAuth ? "/login" : `/login?next=${encodeURIComponent(pathname)}`}
                    className="btn btn-primary mb-2 w-full normal-case"
                    onClick={() => setAccountOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
                <Link href="/account" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setAccountOpen(false)}>
                  My Account
                </Link>
                <Link href="/account/orders" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setAccountOpen(false)}>
                  Orders
                </Link>
                <Link href="/account/wishlist" className="flex items-center gap-2 rounded px-3 py-2 hover:bg-sand" onClick={() => setAccountOpen(false)}>
                  <Heart size={14} /> Saved Items
                </Link>
                <Link href="/account/pre-orders" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setAccountOpen(false)}>
                  Pre-orders
                </Link>
              </div>
            )}
          </div>
          <div className="relative">
            <button
              className="flex items-center gap-1.5 px-2 py-1 text-sm hover:text-brand"
              onClick={() => {
                setHelpOpen((v) => !v);
                setAccountOpen(false);
              }}
            >
              <HelpCircle size={18} />
              <span>Help</span>
              <ChevronDown size={14} />
            </button>
            {helpOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 w-56 rounded bg-white p-2 shadow-lg">
                <Link href="/help" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setHelpOpen(false)}>
                  Help Center
                </Link>
                <Link href="/help#place-order" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setHelpOpen(false)}>
                  Place an order
                </Link>
                <Link href="/track-order" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setHelpOpen(false)}>
                  Track your order
                </Link>
                <Link href="/policies/returns" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setHelpOpen(false)}>
                  Returns & refunds
                </Link>
                <Link href="/contact" className="block rounded px-3 py-2 hover:bg-sand" onClick={() => setHelpOpen(false)}>
                  Contact us
                </Link>
              </div>
            )}
          </div>
          <Link href="/cart" className="relative flex items-center gap-1.5 px-2 py-1 text-sm hover:text-brand">
            <ShoppingCart size={20} />
            <span>Cart</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink/40" onClick={() => setOpen(false)}>
          <div
            className="h-full w-[min(20rem,86vw)] overflow-y-auto bg-white p-5 pb-[calc(var(--tab-h)+var(--safe-bottom)+1.25rem)] pt-[max(1.25rem,env(safe-area-inset-top))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Logo compact />
              <button className="grid h-11 w-11 place-items-center" onClick={() => setOpen(false)} aria-label="Close menu">
                <X />
              </button>
            </div>
            <nav className="mt-5 grid grid-cols-2 gap-2 text-sm font-semibold">
              <Link
                href={userName ? "/account" : isAuth ? "/login" : `/login?next=${encodeURIComponent(pathname)}`}
                className="rounded-xl bg-sand px-3 py-3"
                onClick={() => setOpen(false)}
              >
                {userName ? "Account" : "Sign in"}
              </Link>
              <Link href="/account/wishlist" className="rounded-xl bg-sand px-3 py-3" onClick={() => setOpen(false)}>
                Saved
              </Link>
              <Link href="/sell" className="rounded-xl bg-sand px-3 py-3" onClick={() => setOpen(false)}>
                Sell
              </Link>
              <Link href="/help" className="rounded-xl bg-sand px-3 py-3" onClick={() => setOpen(false)}>
                Help
              </Link>
            </nav>
            <div className="mt-5 space-y-1 text-sm">
              <a href={`mailto:${CONTACT.email}`} className="block rounded-xl px-3 py-3 hover:bg-sand">
                {CONTACT.email}
              </a>
              <a href={CONTACT.telHref} className="block rounded-xl px-3 py-3 hover:bg-sand">
                {CONTACT.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-xs font-bold uppercase text-muted">Categories</p>
            <nav className="mt-3 grid gap-1 text-sm">
              {cats.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-xl px-3 py-3 hover:bg-sand"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
