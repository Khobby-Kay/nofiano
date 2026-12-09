import Link from "next/link";

export const metadata = {
  title: "Sell on Nofiano",
  description: "Partner with Nofiano to sell products, farm produce or branding services in Ghana.",
};

export default function SellPage() {
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold">Sell on Nofiano</h1>
      <p className="mt-3 text-muted">
        Reach shoppers who already buy electronics, fashion, farm produce and branded merch in one place.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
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
        Email <a href="mailto:partners@nofiano.com">partners@nofiano.com</a> or{" "}
        <Link href="/contact" className="text-brand">
          contact the team
        </Link>
        .
      </p>
    </div>
  );
}
