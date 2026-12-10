import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate, formatMoney } from "@/lib/utils";

export default async function RequestsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const requests = await db.sourcingRequest.findMany({
    where: { userId: session.id },
    include: { quotations: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="container-page py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">Sourcing requests</h1>
      <div className="mt-6 space-y-4">
        {requests.map((r) => (
          <article key={r.id} className="card p-5">
            <p className="text-xs text-muted">
              {r.reference} · {formatDate(r.createdAt)}
            </p>
            <h2 className="mt-1 text-lg">{r.productName}</h2>
            <p className="text-sm">{r.status.replaceAll("_", " ")}</p>
            {r.quotations.map((q) => (
              <p key={q.id} className="mt-2 text-sm">
                Quote {formatMoney(q.totalPesewas)} {q.accepted ? "· accepted" : ""}
              </p>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
