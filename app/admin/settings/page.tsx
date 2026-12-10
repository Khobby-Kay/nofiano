import Link from "next/link";
import { PageHead } from "@/components/admin/ui";
import { KaytechCredit } from "@/components/kaytech-credit";

export const metadata = { title: "Store Settings" };

export default function AdminSettings() {
  return (
    <div>
      <PageHead title="Store Settings" lede="Storefront, payments and catalogue defaults." />
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Storefront</h2>
          <p className="mt-2 text-sm text-muted">Nofiano Ghana marketplace — orange and white Jumia-style shop.</p>
          <Link href="/" className="mt-4 inline-block text-sm font-semibold text-brand">
            Open store
          </Link>
        </article>
        <article className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Payments</h2>
          <p className="mt-2 text-sm text-muted">Paystack for MoMo, Visa and Mastercard. Demo checkout is on until live keys are set.</p>
          <Link href="/admin/payments" className="mt-4 inline-block text-sm font-semibold text-brand">
            View payments
          </Link>
        </article>
        <article className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Farm Fresh</h2>
          <p className="mt-2 text-sm text-muted">Live chicken variants, dressed birds and produce run on independent stock.</p>
          <Link href="/admin/farm" className="mt-4 inline-block text-sm font-semibold text-brand">
            Manage farm stock
          </Link>
        </article>
        <article className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
          <KaytechCredit />
        </article>
      </div>
    </div>
  );
}
