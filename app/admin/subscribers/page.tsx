import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { AdminTable, PageHead } from "@/components/admin/ui";

export const metadata = { title: "Subscribers" };

export default async function AdminSubscribers() {
  const people = await db.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageHead title="Subscriber" lede="Customers who can receive Nofiano updates." />
      <AdminTable headers={["Name", "Email", "Phone", "Joined"]}>
        {people.map((p) => (
          <tr key={p.id} className="border-t border-[#eef0f2]">
            <td className="px-4 py-3 font-semibold">{p.name}</td>
            <td className="px-4 py-3">{p.email}</td>
            <td className="px-4 py-3 text-sm">{p.phone || "—"}</td>
            <td className="px-4 py-3 text-sm">{formatDate(p.createdAt)}</td>
          </tr>
        ))}
      </AdminTable>
      {people.length === 0 ? <p className="mt-6 text-sm text-[#9aa0a6]">No subscribers yet.</p> : null}
    </div>
  );
}
