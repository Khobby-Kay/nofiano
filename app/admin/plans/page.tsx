import { PageHead } from "@/components/admin/ui";
import { KaytechCredit } from "@/components/kaytech-credit";

export const metadata = { title: "Plans" };

const plans = [
  { name: "Marketplace", detail: "Ready-stock catalogue with Paystack checkout.", price: "Included" },
  { name: "Farm Fresh", detail: "Live chicken variants and harvest slots.", price: "Included" },
  { name: "Pre-order", detail: "Deposit per product, shipment tracking.", price: "Included" },
  { name: "Sourcing", detail: "Request Anything — quoted before payment.", price: "Included" },
];

export default function AdminPlans() {
  return (
    <div>
      <PageHead title="Plans" lede="Nofiano channels on this store." />
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((p) => (
          <article key={p.name} className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-[#2b2f33]">{p.name}</h2>
            <p className="mt-2 text-sm text-[#6b7280]">{p.detail}</p>
            <p className="mt-4 text-sm font-semibold text-brand">{p.price}</p>
          </article>
        ))}
      </div>
      <KaytechCredit className="mt-8 text-xs text-[#9aa0a6]" />
    </div>
  );
}
