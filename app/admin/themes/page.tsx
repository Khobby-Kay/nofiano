import { ThemeBoard } from "@/components/admin/theme-board";
import { KaytechCredit } from "@/components/kaytech-credit";
import { getStoreThemeChoice } from "@/lib/store-theme";
import { resolveTheme } from "@/lib/store-themes";

export const metadata = { title: "Manage Themes" };

export default async function AdminThemes() {
  const choice = resolveTheme(await getStoreThemeChoice());
  return (
    <div>
      <ThemeBoard initial={{ id: choice.theme.id, color: choice.color }} />
      <KaytechCredit className="mt-8 text-xs text-[#9aa0a6]" />
    </div>
  );
}
