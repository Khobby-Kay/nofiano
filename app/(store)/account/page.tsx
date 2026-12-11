import Link from "next/link";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const session = await requireSession("/account");
  const user = await db.user.findUnique({
    where: { id: session.id },
    include: {
      orders: { orderBy: { createdAt: "desc" }, take: 5 },
      requests: { orderBy: { createdAt: "desc" }, take: 5 },
      notifications: { orderBy: { createdAt: "desc" }, take: 5 },
    },
  });
  if (!user) redirect("/login");

  return (
    <div className="container-page py-5 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase text-muted">Account</p>
          <h1 className="text-2xl font-extrabold">Hello, {user.name.split(" ")[0]}</h1>
        </div>
        <form action="/api/auth/logout" method="post">
          <button className="btn btn-ghost">Sign out</button>
        </form>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Orders", "/account/orders"],
          ["Pre-orders", "/account/pre-orders"],
          ["Sourcing", "/account/requests"],
          ["Payments", "/account/payments"],
          ["Addresses", "/account/addresses"],
          ["Saved items", "/account/wishlist"],
          ["Profile", "/account/profile"],
          ["Track order", "/track-order"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="card flex min-h-14 items-center p-4 font-medium hover:text-brand">
            {label}
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-bold">Recent orders</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {user.orders.map((o) => (
              <li key={o.id} className="flex justify-between">
                <Link href={`/account/orders/${o.reference}`} className="text-brand">
                  {o.reference}
                </Link>
                <span>
                  {formatMoney(o.totalPesewas)} · {o.status.replaceAll("_", " ")}
                </span>
              </li>
            ))}
            {user.orders.length === 0 && <li className="text-muted">No orders yet.</li>}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="font-bold">Notifications</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {user.notifications.map((n) => (
              <li key={n.id}>
                <p className="font-medium">{n.title}</p>
                <p className="text-muted">{n.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
