import { PrismaClient } from "@prisma/client";
import path from "node:path";

const updates: { slug: string; url: string; alt: string }[] = [
  { slug: "samsung-galaxy-a35", url: "/products/phone.jpg", alt: "Samsung Galaxy smartphone" },
  { slug: "infinix-hot-40", url: "/products/phone-android.jpg", alt: "Android smartphone" },
  { slug: "premium-anc-headphones", url: "/products/headphones.jpg", alt: "Over-ear headphones" },
  { slug: "linen-lounge-set", url: "/products/lounge.jpg", alt: "Linen lounge set" },
  { slug: "ceramic-dinner-set", url: "/products/plates.jpg", alt: "Ceramic dinner plates" },
  { slug: "premium-digital-air-fryer", url: "/products/airfryer.jpg", alt: "Digital air fryer" },
  { slug: "haier-200l-refrigerator", url: "/products/fridge.jpg", alt: "Refrigerator" },
  { slug: "ergonomic-office-chair", url: "/products/chair.jpg", alt: "Mesh office chair" },
  { slug: "dressed-chicken", url: "/products/chicken.jpg", alt: "Dressed chicken" },
  { slug: "fresh-tomatoes", url: "/products/tomatoes.jpg", alt: "Fresh tomatoes" },
  { slug: "farm-eggs", url: "/products/eggs.jpg", alt: "Farm eggs" },
  { slug: "standing-fan-18", url: "/products/fan.jpg", alt: "Standing fan" },
  { slug: "slim-power-bank", url: "/products/powerbank.jpg", alt: "Power bank" },
  { slug: "hp-15s-i5", url: "/products/laptop.jpg", alt: "Laptop" },
  { slug: "cooking-oil-5l", url: "/products/oil.jpg", alt: "Cooking oil" },
  { slug: "branded-cotton-tshirt", url: "/products/tee.jpg", alt: "Cotton t-shirt" },
  { slug: "branded-polo-shirt", url: "/products/polo.jpg", alt: "Polo shirt" },
  { slug: "branded-hoodie", url: "/products/hoodie.jpg", alt: "Hoodie" },
  { slug: "branded-ceramic-mug", url: "/products/mug.jpg", alt: "Ceramic mug" },
  { slug: "branded-travel-tumbler", url: "/products/tumbler.jpg", alt: "Travel tumbler" },
  { slug: "branded-tote-bag", url: "/products/tote.jpg", alt: "Canvas tote bag" },
  { slug: "branded-cap", url: "/products/cap.jpg", alt: "Baseball cap" },
  { slug: "branded-notebook", url: "/products/notebook.jpg", alt: "Notebook" },
  { slug: "pineapples", url: "/products/pineapple.jpg", alt: "Pineapple" },
];

async function apply(url: string) {
  const db = new PrismaClient({ datasources: { db: { url } } });
  console.log("db", url);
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

async function main() {
  const prismaDir = path.join(process.cwd(), "prisma");
  const dbs = [path.join(prismaDir, "dev.db"), path.join(prismaDir, "data.db")];
  for (const file of dbs) {
    await apply(`file:${file.replaceAll("\\", "/")}`);
  }
}

main();
