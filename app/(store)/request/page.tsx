import { RequestForm } from "@/components/request-form";

export const metadata = {
  title: "International product sourcing in Ghana",
  description: "Request any product that is not listed. Nofiano will source it, quote you, and deliver.",
};

export default function RequestPage() {
  return (
    <div className="container-page grid gap-6 py-5 md:py-8 lg:grid-cols-2">
      <div className="rounded bg-white p-4 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Request Anything</p>
        <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">If it exists, we can try to get it.</h1>
        <p className="mt-4 text-sm text-muted">
          Describe the product, drop a supplier link or photo, and we&apos;ll send a quotation covering
          product cost, sourcing fee and shipping. You only pay after you accept the quote.
        </p>
        <ol className="mt-6 space-y-2 text-sm">
          <li>1. Submit a request</li>
          <li>2. We review suppliers and costs</li>
          <li>3. You receive a quotation</li>
          <li>4. Approve, pay, and we source</li>
        </ol>
      </div>
      <div className="card p-4 sm:p-6">
        <RequestForm />
      </div>
    </div>
  );
}
