import { db } from "@/lib/db";
import { DEFAULT_THEME, type ThemeChoice } from "@/lib/store-themes";

export async function getStoreThemeChoice(): Promise<ThemeChoice> {
  try {
    const row = await db.setting.findUnique({ where: { key: "storefront.theme" } });
    if (!row) return DEFAULT_THEME;
    return { ...DEFAULT_THEME, ...JSON.parse(row.value) };
  } catch {
    return DEFAULT_THEME;
  }
}
