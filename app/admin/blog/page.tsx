import { PageHead } from "@/components/admin/ui";
import { KaytechCredit } from "@/components/kaytech-credit";

export const metadata = { title: "Blog" };

export default function AdminBlog() {
  return (
    <div>
      <PageHead title="Blog" lede="Stories and buying guides for the Nofiano storefront." />
      <div className="rounded-2xl border border-[#eef0f2] bg-white px-6 py-16 text-center shadow-sm">
        <p className="text-lg font-semibold text-[#2b2f33]">No posts yet</p>
        <p className="mt-2 text-sm text-[#6b7280]">When you publish, they will appear here and on the storefront journal.</p>
        <KaytechCredit className="mt-6 text-xs text-[#9aa0a6]" />
      </div>
    </div>
  );
}
