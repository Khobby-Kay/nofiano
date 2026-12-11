import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AddressesPage() {
  const session = await requireSession("/account/addresses");
  const addresses = await db.address.findMany({ where: { userId: session.id } });
  return (
    <div className="container-page py-5 md:py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">Addresses</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {addresses.map((a) => (
          <article key={a.id} className="card p-5">
            <p className="text-xs text-muted">{a.label}</p>
            <p className="mt-2">
              {a.fullName}
              <br />
              {a.line1}
              <br />
              {a.city}, {a.region}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
