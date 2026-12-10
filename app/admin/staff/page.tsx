import { db } from "@/lib/db";
import { canManageStaff, getSession } from "@/lib/auth";
import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";
import { StaffForm } from "@/components/admin/staff-form";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Staff" };

export default async function AdminStaff() {
  const session = await getSession();
  const canAdd = session ? canManageStaff(session.role) : false;
  const staff = await db.user.findMany({
    where: { role: { not: "CUSTOMER" } },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <PageHead title="Staff" lede="People who can sign in to Seller Center." />
      {canAdd ? <StaffForm /> : <p className="mb-4 text-sm text-[#6b7280]">Only a super admin can add new staff logins.</p>}
      <AdminTable headers={["Name", "Email", "Role", "Phone", "Joined"]}>
        {staff.map((s) => (
          <tr key={s.id} className="border-t border-[#eef0f2]">
            <td className="px-4 py-3 font-semibold">{s.name}</td>
            <td className="px-4 py-3">{s.email}</td>
            <td className="px-4 py-3">
              <StatusBadge status={s.role} />
            </td>
            <td className="px-4 py-3 text-sm">{s.phone || "—"}</td>
            <td className="px-4 py-3 text-sm text-[#6b7280]">{formatDate(s.createdAt)}</td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
