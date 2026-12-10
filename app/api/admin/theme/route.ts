import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { canAccessAdmin, getSession } from "@/lib/auth";
import { resolveTheme } from "@/lib/store-themes";

export async function GET() {
  const session = await getSession();
  if (!session || !canAccessAdmin(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const row = await db.setting.findUnique({ where: { key: "storefront.theme" } });
  const choice = row ? JSON.parse(row.value) : { id: "marketplace", color: "#ff7d24" };
  return NextResponse.json(resolveTheme(choice));
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session || !canAccessAdmin(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const { theme, color } = resolveTheme({ id: String(body.id || ""), color: String(body.color || "") });
  const value = JSON.stringify({ id: theme.id, color });
  await db.setting.upsert({
    where: { key: "storefront.theme" },
    update: { value },
    create: { key: "storefront.theme", value },
  });
  return NextResponse.json({ id: theme.id, color });
}
