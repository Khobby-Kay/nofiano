import Link from "next/link";
import { CONTACT } from "@/components/brand";
import { PaymentLogos } from "@/components/payment-logos";

export const metadata = {
  title: "Help Center",
  description: "How to shop, pay, track, return and request products on Nofiano Ghana.",
};

const topics = [
  {
    id: "place-order",
    title: "How can I place an order?",
    body: "Search or browse a category, open a product, add it to cart, then checkout. You can mix ready-stock, pre-order, Farm Fresh and branded merch in one basket. Guest checkout is allowed.",
  },
  {
    id: "payments",
    title: "What payment methods do you accept?",
    body: "Pay at checkout with mobile money or card. Nofiano Pay is processed securely and confirmed on the server — returning to a success page is not enough.",
  },
  {
    id: "delivery",
    title: "How long does delivery take?",
    body: "Ready-stock and branding: Accra 1–3 days, other regions 3–7 days. Farm Fresh follows the slot you pick (Wednesday/Friday delivery or Saturday collection). Pre-order items follow the named shipment window, then a local delivery date after arrival.",
  },
  {
    id: "returns",
    title: "Do you offer refunds or returns?",
    body: "Ready-stock can be returned in original condition within 7 days. Farm Fresh is not returnable unless damaged. Pre-orders follow the pre-order policy. Start a return from Help or your order page.",
  },
  {
    id: "track",
    title: "How do I track my order?",
    body: "Use Track your order with the NF- reference from your email, or open Orders in My Account.",
  },
  {
    id: "branding",
    title: "How does branding / print work?",
    body: "Open Branding, pick shirts, cups or other merch, choose screen print, DTG, vinyl, embroidery, sublimation or UV, add artwork notes, then checkout. Minimum quantities depend on the print type.",
  },
  {
    id: "request",
    title: "What if the product is not listed?",
    body: "Use Request Anything. We quote first (product, sourcing fee, shipping). You pay only after you accept.",
  },
];

export default function HelpPage() {
  return (
    <div className="container-page max-w-3xl py-5 md:py-8">
      <h1 className="text-2xl font-extrabold md:text-3xl">Help Center</h1>
      <p className="mt-2 text-muted">The same shopping help you expect from a Ghana marketplace — plus Nofiano extras.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/track-order" className="btn btn-primary normal-case">
          Track order
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact us
        </Link>
        <Link href="/policies/returns" className="btn btn-ghost">
          Returns policy
        </Link>
      </div>
      <p className="mt-4 text-sm text-muted">
        Need a person? Email{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand">
          {CONTACT.email}
        </a>{" "}
        or call{" "}
        <a href={CONTACT.telHref} className="font-semibold text-brand">
          {CONTACT.phoneDisplay}
        </a>
        .
      </p>
      <dl className="mt-8 space-y-6">
        {topics.map((t) => (
          <div key={t.id} id={t.id} className="card p-5">
            <dt className="font-semibold">{t.title}</dt>
            <dd className="mt-2 text-sm text-muted">{t.body}</dd>
            {t.id === "payments" ? <PaymentLogos className="mt-3" /> : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
