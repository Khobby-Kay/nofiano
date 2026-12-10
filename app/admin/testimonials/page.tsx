import { db } from "@/lib/db";
import { AdminTable, PageHead } from "@/components/admin/ui";

export const metadata = { title: "Testimonials" };

export default async function AdminTestimonials() {
  const reviews = await db.review.findMany({
    include: { user: true, product: true },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div>
      <PageHead title="Testimonial" lede="Customer reviews shown on product pages." />
      <AdminTable headers={["Customer", "Product", "Rating", "Comment"]}>
        {reviews.map((r) => (
          <tr key={r.id} className="border-t border-[#eef0f2]">
            <td className="px-4 py-3 font-semibold">{r.user.name}</td>
            <td className="px-4 py-3">{r.product.name}</td>
            <td className="px-4 py-3 text-[#22c55e]">{"★".repeat(r.rating)}</td>
            <td className="px-4 py-3 text-sm text-[#6b7280]">{r.body}</td>
          </tr>
        ))}
      </AdminTable>
      {reviews.length === 0 ? <p className="mt-6 text-sm text-[#9aa0a6]">No testimonials yet.</p> : null}
    </div>
  );
}
