import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { canAccessAdmin, getSession, ROLE_PERMISSIONS } from "@/lib/auth";
import { AdminShell } from "@/components/admin/shell";
import { db } from "@/lib/db";

export const metadata = { title: { default: "Seller Center", template: "%s | Nofiano Seller" }, robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const path = headerList.get("x-pathname") || "";
  const isLogin = path === "/admin/login" || path.endsWith("/admin/login");
  const session = await getSession();

  if (!session) return children;
  if (!canAccessAdmin(session.role)) redirect("/account");
  if (isLogin) redirect("/admin");

  const [pendingOrders, openRequests, lowStock] = await Promise.all([
    db.order.count({ where: { status: { in: ["PENDING_PAYMENT", "PAID", "CONFIRMED"] } } }),
    db.sourcingRequest.count({ where: { status: { in: ["NEW", "UNDER_REVIEW", "QUOTED"] } } }),
    db.inventory.count({ where: { quantity: { lte: 5 } } }),
  ]);

  const notices = [
    pendingOrders ? { id: "orders", title: `${pendingOrders} orders need action`, href: "/admin/orders", action: true } : null,
    openRequests ? { id: "requests", title: `${openRequests} sourcing requests open`, href: "/admin/requests", action: true } : null,
    lowStock ? { id: "stock", title: `${lowStock} SKUs at low stock`, href: "/admin/inventory", action: true } : null,
  ].filter(Boolean) as { id: string; title: string; href: string; action?: boolean }[];

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      perms={ROLE_PERMISSIONS[session.role] ?? []}
      notices={notices}
      badges={{
        "/admin/orders": pendingOrders,
        "/admin/requests": openRequests,
        "/admin/inventory": lowStock,
      }}
    >
      {children}
    </AdminShell>
  );
}
