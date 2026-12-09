import Link from "next/link";
import { Logo } from "./brand";
import { NewsletterForm } from "./newsletter-form";
import { KaytechCredit } from "./kaytech-credit";

const columns = [
  {
    title: "Need Help?",
    links: [
      ["Help Center", "/help"],
      ["Contact us", "/contact"],
      ["Track order", "/track-order"],
      ["How to shop on Nofiano", "/help#place-order"],
      ["Delivery timelines", "/policies/shipping"],
      ["Returns & refunds", "/policies/returns"],
    ],
  },
  {
    title: "About Nofiano",
    links: [
      ["About us", "/about"],
      ["Nofiano careers", "/about"],
      ["Terms and Conditions", "/policies/terms"],
      ["Privacy Policy", "/policies/privacy"],
      ["Pre-order policy", "/policies/pre-order"],
    ],
  },
  {
    title: "Make money with us",
    links: [
      ["Sell on Nofiano", "/sell"],
      ["Become a farm supplier", "/sell"],
      ["Branding & print partners", "/branding"],
      ["Request Anything desk", "/request"],
    ],
  },
  {
    title: "Shop",
    links: [
      ["All products", "/shop"],
      ["Flash sales", "/flash-sales"],
      ["Top deals", "/deals"],
      ["Farm Fresh", "/farm-fresh"],
      ["Pre-order", "/pre-order"],
      ["Branding", "/branding"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-6 bg-[#282828] text-white md:mt-8">
      <div className="bg-[#323232]">
        <div className="container-page flex flex-col items-center gap-4 py-8 md:flex-row md:justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide">New to Nofiano?</p>
          <p className="text-xs text-white/70">Subscribe for deals, flash sales and shipment arrivals.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="container-page py-8 md:hidden">
        <Logo light />
        <p className="mt-3 max-w-xs text-sm text-white/70">
          Ghana&apos;s marketplace for everyday shopping, custom branding, farm produce and global sourcing.
        </p>
        <p className="mt-4 text-xs uppercase tracking-wider text-white/50">We accept</p>
        <p className="mt-1 text-sm text-white/80">MTN MoMo · Telecel Cash · Visa · Mastercard · Paystack</p>
      </div>
      <div className="container-page hidden gap-10 py-12 sm:grid-cols-2 md:grid lg:grid-cols-5">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-white/70">
            Ghana&apos;s marketplace for everyday shopping, custom branding, farm produce and global sourcing.
          </p>
          <p className="mt-4 text-xs uppercase tracking-wider text-white/50">We accept</p>
          <p className="mt-1 text-sm text-white/80">MTN MoMo · Telecel Cash · Visa · Mastercard · Paystack</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-bold uppercase tracking-wider text-white/90">{col.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map(([label, href]) => (
                <li key={`${col.title}-${href}-${label}`}>
                  <Link href={href} className="text-white/70 hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm text-white/60 md:flex-row md:items-center md:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} Nofiano. All rights reserved.</p>
          <KaytechCredit />
        </div>
      </div>
    </footer>
  );
}
