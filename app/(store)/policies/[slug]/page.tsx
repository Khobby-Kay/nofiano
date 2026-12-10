import { notFound } from "next/navigation";

const pages: Record<string, { title: string; body: string }> = {
  shipping: {
    title: "Shipping Policy",
    body: "Ready-stock and Farm Fresh orders use local or nationwide delivery, or pickup. Pre-order items receive an estimated arrival window at purchase. A local delivery date is assigned only after the shipment is ready in Ghana.",
  },
  returns: {
    title: "Returns and Refunds",
    body: "Eligible ready-stock items can be returned in original condition within 7 days. Farm Fresh perishable goods are not returnable unless they arrive damaged. Pre-order cancellations before shipment close may be considered; after procurement, refunds are at Nofiano's discretion minus sourcing costs.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "We collect account details, delivery addresses and order history to fulfil purchases. Payments are processed by Paystack or another licensed gateway. We do not sell personal data. You may request access or deletion of your account data.",
  },
  terms: {
    title: "Terms and Conditions",
    body: "By using Nofiano you agree to the listed prices, fulfilment timelines and sourcing quotations. Guest checkout creates an order record tied to the email you provide. Staff accounts are for authorised Nofiano operators only.",
  },
  "pre-order": {
    title: "Pre-Order Policy",
    body: "A pre-order reserves a product on a named shipment. Arrival windows are estimates and can move with shipping and customs. Deposits are recorded against the order. An order is not fully paid until any outstanding balance is cleared. Nofiano will notify you at each shipment milestone.",
  },
};

export async function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: pages[slug]?.title ?? "Policy" };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <div className="container-page max-w-3xl py-8 md:py-14">
      <h1 className="text-2xl font-extrabold md:text-5xl">{page.title}</h1>
      <p className="mt-6 text-muted">{page.body}</p>
    </div>
  );
}
