import Link from "next/link";
import { CONTACT } from "@/components/brand";
import { PhotoHero } from "@/components/photo-hero";

export const metadata = {
  title: "Sell on Nofiano",
  description: "Partner with Nofiano to sell products, farm produce or branding services in Ghana.",
};

export default function SellPage() {
  return (
    <div>
      <PhotoHero image="/brand/photos/cap-transit.jpg" kicker="Partners" title="Sell on Nofiano">
        <p className="mt-3 max-w-xl text-white/90">
          Reach shoppers who already buy electronics, fashion, farm produce and branded merch in one place.
        </p>
      </PhotoHero>
      <div className="container-page max-w-3xl py-8 md:py-10">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Marketplace sellers", "List ready-stock products with Nofiano fulfilment."],
          ["Farm partners", "Supply poultry, vegetables and fruit into Farm Fresh slots."],
          ["Print shops", "Fulfil branding orders: shirts, cups and equipment."],
        ].map(([title, body]) => (
          <article key={title} className="card p-4">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted">{body}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm">
        Email{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand">
          {CONTACT.email}
        </a>{" "}
        or call{" "}
        <a href={CONTACT.telHref} className="font-semibold text-brand">
          {CONTACT.phoneDisplay}
        </a>
        . You can also{" "}
        <Link href="/contact" className="text-brand">
          contact the team
        </Link>
        .
      </p>
      </div>
    </div>
  );
}
