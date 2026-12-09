import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";

export default async function WishlistPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const items = await db.wishlistItem.findMany({
    where: { userId: session.id },
    include: { product: { include: { images: { take: 1 }, shipment: true } } },
  });
  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-extrabold">Saved items</h1>
      {items.length === 0 ? (
        <p className="mt-4 text-muted">No saved products yet.</p>
      ) : (
        <div className="product-grid mt-4">
          {items.map((i) => (
            <ProductCard key={i.id} product={i.product} />
          ))}
        </div>
      )}
    </div>
  );
}
