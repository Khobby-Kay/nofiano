import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const variants = [
  { name: "Rooster", pricePesewas: 12000, stock: 18, attributes: "type:rooster", imageUrl: "/farm/chicken/rooster.jpg" },
  { name: "Broiler", pricePesewas: 8500, stock: 40, attributes: "type:broiler", imageUrl: "/farm/chicken/broilers.jpg" },
  { name: "Layer hen", pricePesewas: 9500, stock: 28, attributes: "type:layer", imageUrl: "/farm/chicken/layers.jpg" },
  { name: "Free-range", pricePesewas: 11000, stock: 22, attributes: "type:free-range", imageUrl: "/farm/chicken/free-range.jpg" },
];

async function main() {
  const product = await db.product.findUnique({ where: { slug: "live-chicken" } });
  if (!product) {
    console.log("live-chicken not found");
    return;
  }
  await db.productImage.deleteMany({ where: { productId: product.id } });
  await db.productVariant.deleteMany({ where: { productId: product.id } });
  await db.productImage.createMany({
    data: [
      { productId: product.id, url: "/farm/chicken/rooster.jpg", alt: "Nofiano rooster", sortOrder: 0 },
      { productId: product.id, url: "/farm/chicken/broilers.jpg", alt: "Farm broilers", sortOrder: 1 },
      { productId: product.id, url: "/farm/chicken/layers.jpg", alt: "Layer hens", sortOrder: 2 },
      { productId: product.id, url: "/farm/chicken/free-range.jpg", alt: "Free-range chickens", sortOrder: 3 },
    ],
  });
  await db.productVariant.createMany({
    data: variants.map((v) => ({
      productId: product.id,
      unit: "bird",
      available: true,
      ...v,
    })),
  });
  await db.product.update({
    where: { id: product.id },
    data: {
      description:
        "Healthy live birds from Nofiano farm operations. Pick rooster, broiler, layer hen or free-range. Separate stock from dressed chicken.",
      pricePesewas: 8500,
    },
  });
  await db.inventory.upsert({
    where: { productId: product.id },
    update: { quantity: 108 },
    create: { productId: product.id, quantity: 108, lowStockAt: 5 },
  });
  console.log("Updated live-chicken variants");
}

main().finally(() => db.$disconnect());
