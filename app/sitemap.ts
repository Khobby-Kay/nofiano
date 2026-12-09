import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { site } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await db.product.findMany({ select: { slug: true, updatedAt: true } });
  const categories = await db.category.findMany({ select: { slug: true } });
  const staticPaths = [
    "",
    "/shop",
    "/pre-order",
    "/farm-fresh",
    "/request",
    "/branding",
    "/flash-sales",
    "/deals",
    "/help",
    "/track-order",
    "/sell",
    "/about",
    "/contact",
    "/faqs",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
    "/policies/pre-order",
  ];
  return [
    ...staticPaths.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${site.url}/shop?category=${c.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...products.map((p) => ({
      url: `${site.url}/product/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
