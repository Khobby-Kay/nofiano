import { PrismaClient } from "@prisma/client";

const updates: { slug: string; url: string; alt: string }[] = [
  { slug: "samsung-galaxy-a35", url: "/brand/photos/phones.jpg", alt: "Smartphone" },
  { slug: "infinix-hot-40", url: "/brand/photos/phones.jpg", alt: "Infinix phone" },
  { slug: "premium-anc-headphones", url: "/brand/photos/billboard.jpg", alt: "Headphones" },
  { slug: "linen-lounge-set", url: "/brand/photos/tee-worn.jpg", alt: "Lounge set" },
  { slug: "branded-cotton-tshirt", url: "/brand/photos/tee-hanger.jpg", alt: "Branded cotton t-shirt" },
  { slug: "branded-polo-shirt", url: "/brand/photos/tee-worn.jpg", alt: "Branded polo shirt" },
  { slug: "branded-hoodie", url: "/brand/photos/tee-worn.jpg", alt: "Branded hoodie" },
  { slug: "branded-cap", url: "/brand/photos/cap-transit.jpg", alt: "Branded cap" },
  { slug: "branded-notebook", url: "/brand/photos/envelope.jpg", alt: "Branded notebook" },
];

async function main() {
  const db = new PrismaClient();
  for (const item of updates) {
    const product = await db.product.findUnique({
      where: { slug: item.slug },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
    if (!product) {
      console.log("skip missing", item.slug);
      continue;
    }
    if (product.images[0]) {
      await db.productImage.update({
        where: { id: product.images[0].id },
        data: { url: item.url, alt: item.alt },
      });
    } else {
      await db.productImage.create({
        data: { productId: product.id, url: item.url, alt: item.alt, sortOrder: 0 },
      });
    }
    console.log("updated", item.slug);
  }
  await db.$disconnect();
}

main();
