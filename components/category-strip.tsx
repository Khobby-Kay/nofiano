import Link from "next/link";
import {
  Cpu,
  Home,
  Laptop,
  Printer,
  Refrigerator,
  Shirt,
  Smartphone,
  Sparkles,
  Store,
  Tractor,
} from "lucide-react";

const items = [
  { href: "/shop", label: "All shops", Icon: Store },
  { href: "/shop?category=phones", label: "Phones", Icon: Smartphone },
  { href: "/shop?category=beauty", label: "Health & Beauty", Icon: Sparkles },
  { href: "/shop?category=home-appliances", label: "Home & Office", Icon: Home },
  { href: "/shop?category=home-appliances", label: "Appliances", Icon: Refrigerator },
  { href: "/shop?category=electronics", label: "Electronics", Icon: Cpu },
  { href: "/shop?category=computing", label: "Computing", Icon: Laptop },
  { href: "/shop?category=fashion", label: "Fashion", Icon: Shirt },
  { href: "/farm-fresh", label: "Farm Fresh", Icon: Tractor },
  { href: "/branding", label: "Branding", Icon: Printer },
];

export function CategoryStrip() {
  return (
    <nav className="hidden border-b border-black/5 bg-white md:block">
      <div className="container-page flex items-center gap-1 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(({ href, label, Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-semibold text-ink hover:bg-sand hover:text-brand"
          >
            <Icon size={15} className="text-muted" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
