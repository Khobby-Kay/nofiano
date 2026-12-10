import { db } from "@/lib/db";
import { QuoteForm } from "@/components/admin/quote-form";

export default async function AdminRequests() {
  const requests = await db.sourcingRequest.findMany({
    include: { quotations: true, assignedTo: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="text-2xl font-bold">Sourcing requests</h1>
      <div className="mt-6 space-y-4">
        {requests.map((r) => (
          <article key={r.id} className="card p-5">
            <p className="text-xs text-muted">
              {r.reference} · {r.status}
            </p>
            <h2 className="text-lg font-medium">{r.productName}</h2>
            <p className="text-sm text-muted">
              {r.customerName} · {r.email} · {r.phone} · {r.deliveryLocation}
            </p>
            <p className="mt-2 text-sm">{r.description}</p>
            <QuoteForm id={r.id} />
            {r.quotations.map((q) => (
              <p key={q.id} className="mt-2 text-sm">
                Quoted {(q.totalPesewas / 100).toFixed(2)} GHS {q.accepted ? "· accepted" : ""}
              </p>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
