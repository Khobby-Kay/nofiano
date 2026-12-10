import { PageHead } from "@/components/admin/ui";
import { KaytechCredit } from "@/components/kaytech-credit";

export const metadata = { title: "Referral Program" };

export default function AdminReferral() {
  return (
    <div>
      <PageHead title="Referral Program" lede="Invite codes and seller referrals." />
      <div className="rounded-2xl border border-[#eef0f2] bg-white px-6 py-16 text-center shadow-sm">
        <p className="text-lg font-semibold text-[#2b2f33]">Referral desk is ready to turn on</p>
        <p className="mt-2 text-sm text-[#6b7280]">Share a Nofiano invite once you set a reward in Store Settings.</p>
        <KaytechCredit className="mt-6 text-xs text-[#9aa0a6]" />
      </div>
    </div>
  );
}
