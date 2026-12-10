import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

function later(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

async function main() {
  const passwordHash = await bcrypt.hash("Nofiano123!", 10);

  const admin = await db.user.create({
    data: {
      email: "admin@nofiano.com",
      passwordHash,
      name: "Nofiano Admin",
      phone: "0240000001",
      role: "SUPER_ADMIN",
    },
  });
  const customer = await db.user.create({
    data: {
      email: "ama@nofiano.com",
      passwordHash,
      name: "Ama Mensah",
      phone: "0240000002",
      whatsapp: "0240000002",
      role: "CUSTOMER",
    },
  });
  await db.user.createMany({
    data: [
      { email: "farm@nofiano.com", passwordHash, name: "Farm Manager", role: "FARM_MANAGER", phone: "0240000003" },
      { email: "source@nofiano.com", passwordHash, name: "Sourcing Manager", role: "SOURCING_MANAGER", phone: "0240000004" },
      { email: "finance@nofiano.com", passwordHash, name: "Finance Officer", role: "FINANCE_OFFICER", phone: "0240000005" },
    ],
  });

  await db.address.create({
    data: {
      userId: customer.id,
      label: "Home",
      fullName: "Ama Mensah",
      phone: "0240000002",
      line1: "12 Liberation Road",
      city: "Accra",
      region: "Greater Accra",
      isDefault: true,
    },
  });

  const marketplace = [
    ["Electronics and Gadgets", "electronics"],
    ["Phones and Accessories", "phones"],
    ["Home Appliances", "home-appliances"],
    ["Furniture and Home Essentials", "furniture"],
    ["Fashion and Clothing", "fashion"],
    ["Beauty and Personal Care", "beauty"],
    ["Kitchen and Household Items", "kitchen"],
    ["Office Equipment and Supplies", "office"],
    ["Computing", "computing"],
    ["Supermarket", "supermarket"],
    ["Branding & Print", "branding"],
  ] as const;

  const cats: Record<string, string> = {};
  for (const [i, [name, slug]] of marketplace.entries()) {
    const c = await db.category.create({
      data: {
        name,
        slug,
        channel: "MARKETPLACE",
        sortOrder: i,
        seoTitle: `${name} in Ghana | Nofiano`,
        seoDescription: `Shop ${name.toLowerCase()} on Nofiano. Ready stock, pre-order and sourcing.`,
      },
    });
    cats[slug] = c.id;
  }

  const farmCats = [
    ["Poultry", "poultry"],
    ["Vegetables", "vegetables"],
    ["Fruits", "fruits"],
    ["Other Farm Produce", "farm-produce"],
  ] as const;
  for (const [i, [name, slug]] of farmCats.entries()) {
    const c = await db.category.create({
      data: { name, slug, channel: "FARM_FRESH", sortOrder: i },
    });
    cats[slug] = c.id;
  }

  const ship1 = await db.shipment.create({
    data: {
      reference: "NF-006",
      name: "Nofiano Shipment 006",
      originCountry: "China",
      shippingMethod: "Sea freight",
      opensAt: later(-10),
      closesAt: new Date("2027-01-20"),
      estimatedArrival: new Date("2027-03-05"),
      arrivalWindow: "6–8 weeks",
      status: "PRE_ORDER_OPEN",
      notes: "Container shipment arriving Accra.",
    },
  });
  const ship2 = await db.shipment.create({
    data: {
      reference: "NF-007",
      name: "Nofiano Air Shipment 007",
      originCountry: "UAE",
      shippingMethod: "Air freight",
      opensAt: later(-3),
      closesAt: later(12),
      estimatedArrival: later(18),
      arrivalWindow: "10–14 days",
      status: "PRE_ORDER_OPEN",
    },
  });

  const img = (url: string, alt: string) => ({ url, alt, sortOrder: 0 });

  const products = [
    {
      name: "Samsung Galaxy A35 5G",
      slug: "samsung-galaxy-a35",
      description: "A reliable everyday Android phone with a bright AMOLED display, 5G and a versatile camera system.",
      specifications: "6.6\" AMOLED · 128GB · 8GB RAM · 5000mAh",
      brand: "Samsung",
      categoryId: cats.phones,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 285000,
      compareAtPesewas: 349000,
      featured: true,
      images: [
        img("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80", "Smartphone"),
      ],
      variants: [
        { name: "Awesome Navy / 128GB", pricePesewas: 285000, unit: "piece", stock: 14, attributes: "color:navy" },
        { name: "Lilac / 128GB", pricePesewas: 285000, unit: "piece", stock: 8, attributes: "color:lilac" },
      ],
      inventory: 22,
    },
    {
      name: "Noise-cancelling over-ear headphones",
      slug: "premium-anc-headphones",
      description: "Comfortable travel headphones with active noise cancellation and 30-hour battery life.",
      brand: "Nofiano Select",
      categoryId: cats.electronics,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 89000,
      compareAtPesewas: 145000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80", "Headphones")],
      variants: [],
      inventory: 18,
    },
    {
      name: "Linen blend lounge set",
      slug: "linen-lounge-set",
      description: "Breathable two-piece set for warm Ghanaian evenings. Tailored but relaxed.",
      brand: "Nofiano Atelier",
      categoryId: cats.fashion,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 42000,
      compareAtPesewas: 68000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80", "Lounge set")],
      variants: [
        { name: "Sand / M", pricePesewas: 42000, unit: "set", stock: 6, attributes: "size:M" },
        { name: "Sand / L", pricePesewas: 42000, unit: "set", stock: 4, attributes: "size:L" },
      ],
      inventory: 10,
    },
    {
      name: "Ceramic dinner set (12-piece)",
      slug: "ceramic-dinner-set",
      description: "Stoneware plates and bowls with a matte glaze. Dishwasher safe.",
      categoryId: cats.kitchen,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 56000,
      compareAtPesewas: 89000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=80", "Dinner set")],
      variants: [],
      inventory: 9,
    },
    {
      name: "Premium Digital Air Fryer",
      slug: "premium-digital-air-fryer",
      description:
        "Hot-air circulation air fryer for everyday Ghanaian cooking. Reserve yours on shipment NF-006.",
      specifications: "5.5L · Digital display · 1700W",
      brand: "Nofiano Home",
      categoryId: cats["home-appliances"],
      channel: "PRE_ORDER" as const,
      availability: "PRE_ORDER" as const,
      pricePesewas: 125000,
      compareAtPesewas: 189000,
      featured: true,
      paymentModel: "DEPOSIT" as const,
      depositPercent: 50,
      minOrderQty: 1,
      shipmentId: ship1.id,
      estimatedArrival: "6–8 weeks",
      preOrderClosesAt: new Date("2027-01-20"),
      images: [img("https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80", "Air fryer")],
      variants: [
        { name: "Black", pricePesewas: 125000, unit: "piece", stock: 40, attributes: "color:black" },
        { name: "Cream", pricePesewas: 129000, unit: "piece", stock: 20, attributes: "color:cream" },
      ],
      inventory: 60,
    },
    {
      name: "Haier 200L refrigerator",
      slug: "haier-200l-refrigerator",
      description: "Compact fridge freezer suited to Accra apartments. Arriving with shipment NF-006.",
      categoryId: cats["home-appliances"],
      channel: "PRE_ORDER" as const,
      availability: "PRE_ORDER" as const,
      pricePesewas: 285000,
      paymentModel: "DEPOSIT" as const,
      depositPercent: 40,
      shipmentId: ship1.id,
      estimatedArrival: "6–8 weeks",
      preOrderClosesAt: new Date("2027-01-20"),
      images: [img("https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80", "Refrigerator")],
      variants: [],
      inventory: 15,
    },
    {
      name: "Ergonomic office chair",
      slug: "ergonomic-office-chair",
      description: "Mesh back office chair with lumbar support. Air shipment NF-007.",
      categoryId: cats.office,
      channel: "PRE_ORDER" as const,
      availability: "PRE_ORDER" as const,
      pricePesewas: 175000,
      paymentModel: "FULL" as const,
      shipmentId: ship2.id,
      estimatedArrival: "10–14 days",
      images: [img("https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1200&q=80", "Office chair")],
      variants: [],
      inventory: 24,
    },
    {
      name: "Live chicken",
      slug: "live-chicken",
      description:
        "Healthy live birds from Nofiano farm operations. Pick rooster, broiler, layer hen or free-range. Separate stock from dressed chicken.",
      categoryId: cats.poultry,
      channel: "FARM_FRESH" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 8500,
      unit: "bird",
      farmNotes: "Available for Saturday collection and Wednesday delivery.",
      images: [
        img("/farm/chicken/rooster.jpg", "Nofiano rooster"),
        img("/farm/chicken/broilers.jpg", "Farm broilers"),
        img("/farm/chicken/layers.jpg", "Layer hens"),
        img("/farm/chicken/free-range.jpg", "Free-range chickens"),
      ],
      variants: [
        { name: "Rooster", pricePesewas: 12000, unit: "bird", stock: 18, attributes: "type:rooster", imageUrl: "/farm/chicken/rooster.jpg" },
        { name: "Broiler", pricePesewas: 8500, unit: "bird", stock: 40, attributes: "type:broiler", imageUrl: "/farm/chicken/broilers.jpg" },
        { name: "Layer hen", pricePesewas: 9500, unit: "bird", stock: 28, attributes: "type:layer", imageUrl: "/farm/chicken/layers.jpg" },
        { name: "Free-range", pricePesewas: 11000, unit: "bird", stock: 22, attributes: "type:free-range", imageUrl: "/farm/chicken/free-range.jpg" },
      ],
      inventory: 108,
    },
    {
      name: "Dressed chicken",
      slug: "dressed-chicken",
      description: "Cleaned and dressed whole chicken. Specify cut preferences at checkout notes.",
      categoryId: cats.poultry,
      channel: "FARM_FRESH" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 9500,
      unit: "bird",
      images: [img("https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=1200&q=80", "Dressed chicken")],
      variants: [
        { name: "Whole bird", pricePesewas: 9500, unit: "bird", stock: 30, attributes: "cut:whole" },
        { name: "Portions", pricePesewas: 11000, unit: "pack", stock: 18, attributes: "cut:portions" },
      ],
      inventory: 48,
    },
    {
      name: "Fresh tomatoes",
      slug: "fresh-tomatoes",
      description: "Ripe local tomatoes. Sold by kilogram, basket or crate.",
      categoryId: cats.vegetables,
      channel: "FARM_FRESH" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 1800,
      unit: "kg",
      featured: true,
      images: [img("https://images.unsplash.com/photo-1546470427-e5ac89c8ba33?auto=format&fit=crop&w=1200&q=80", "Tomatoes")],
      variants: [
        { name: "Per kg", pricePesewas: 1800, unit: "kg", stock: 120, attributes: "unit:kg" },
        { name: "Basket", pricePesewas: 8500, unit: "basket", stock: 20, attributes: "unit:basket" },
        { name: "Crate", pricePesewas: 22000, unit: "crate", stock: 8, attributes: "unit:crate" },
      ],
      inventory: 148,
    },
    {
      name: "Farm eggs",
      slug: "farm-eggs",
      description: "Fresh eggs sold per piece, half crate or full crate.",
      categoryId: cats["farm-produce"],
      channel: "FARM_FRESH" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 300,
      unit: "piece",
      images: [img("https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80", "Eggs")],
      variants: [
        { name: "Per piece", pricePesewas: 300, unit: "piece", stock: 400, attributes: "unit:piece" },
        { name: "Half crate (15)", pricePesewas: 4200, unit: "half-crate", stock: 20, attributes: "unit:half" },
        { name: "Crate (30)", pricePesewas: 8000, unit: "crate", stock: 12, attributes: "unit:crate" },
      ],
      inventory: 432,
    },
    {
      name: "Infinix Hot 40 8GB/256GB",
      slug: "infinix-hot-40",
      description: "Big-battery Android phone popular in Ghana. Dual SIM, 108MP camera.",
      brand: "Infinix",
      categoryId: cats.phones,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 165000,
      compareAtPesewas: 219000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80", "Infinix phone")],
      variants: [
        { name: "Black / 256GB", pricePesewas: 165000, unit: "piece", stock: 20, attributes: "color:black" },
        { name: "Gold / 256GB", pricePesewas: 169000, unit: "piece", stock: 10, attributes: "color:gold" },
      ],
      inventory: 30,
    },
    {
      name: "18-inch standing fan",
      slug: "standing-fan-18",
      description: "3-speed standing fan for Accra heat. Oscillating head, 2-pin plug.",
      categoryId: cats["home-appliances"],
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 13500,
      compareAtPesewas: 28000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1565151443833-29bf2ba5dd8d?auto=format&fit=crop&w=1200&q=80", "Standing fan")],
      variants: [],
      inventory: 40,
    },
    {
      name: "10000mAh slim power bank",
      slug: "slim-power-bank",
      description: "Portable charger with built-in cable. Fast charge for phones.",
      categoryId: cats.electronics,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 7800,
      compareAtPesewas: 14000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=1200&q=80", "Power bank")],
      variants: [],
      inventory: 55,
    },
    {
      name: "HP 15s Intel Core i5 laptop",
      slug: "hp-15s-i5",
      description: "15.6\" office laptop, 8GB RAM, 512GB SSD. Windows 11.",
      brand: "HP",
      categoryId: cats.computing,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 485000,
      compareAtPesewas: 620000,
      featured: true,
      images: [img("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80", "Laptop")],
      variants: [],
      inventory: 8,
    },
    {
      name: "Cooking oil 5 litres",
      slug: "cooking-oil-5l",
      description: "Vegetable cooking oil. Supermarket staple.",
      categoryId: cats.supermarket,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 8500,
      compareAtPesewas: 11000,
      images: [img("https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80", "Cooking oil")],
      variants: [],
      inventory: 80,
    },
    {
      name: "Branded cotton t-shirt",
      slug: "branded-cotton-tshirt",
      description:
        "Unisex 180gsm cotton tee for logos and campaign prints. Choose screen, DTG, vinyl or embroidery in the branding builder.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 4500,
      compareAtPesewas: 7000,
      featured: true,
      specifications: "screen,dtg,vinyl,embroidery",
      images: [img("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80", "Branded t-shirt")],
      variants: [],
      inventory: 200,
    },
    {
      name: "Branded polo shirt",
      slug: "branded-polo-shirt",
      description: "Pique polo for staff uniforms and events. Embroidery recommended.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 7500,
      specifications: "screen,embroidery,vinyl",
      images: [img("https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80", "Polo shirt")],
      variants: [],
      inventory: 120,
    },
    {
      name: "Branded hoodie",
      slug: "branded-hoodie",
      description: "Fleece hoodie with kangaroo pocket. Screen or embroidery on chest/back.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 12000,
      specifications: "screen,dtg,embroidery,vinyl",
      images: [img("https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80", "Hoodie")],
      variants: [],
      inventory: 80,
    },
    {
      name: "Branded ceramic mug",
      slug: "branded-ceramic-mug",
      description: "11oz ceramic mug. Sublimation wrap or UV logo print.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 3500,
      compareAtPesewas: 5000,
      featured: true,
      specifications: "sublimation,uv",
      images: [img("https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=80", "Mug")],
      variants: [],
      inventory: 150,
    },
    {
      name: "Branded travel tumbler",
      slug: "branded-travel-tumbler",
      description: "Stainless steel tumbler with lid. UV or sublimation print.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 6500,
      specifications: "sublimation,uv",
      images: [img("https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=80", "Tumbler")],
      variants: [],
      inventory: 90,
    },
    {
      name: "Branded tote bag",
      slug: "branded-tote-bag",
      description: "Canvas tote for shops and events. Screen or vinyl print.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 2800,
      specifications: "screen,vinyl,dtg",
      images: [img("https://images.unsplash.com/photo-1590874103328-eac38a941954?auto=format&fit=crop&w=1200&q=80", "Tote bag")],
      variants: [],
      inventory: 160,
    },
    {
      name: "Branded cap",
      slug: "branded-cap",
      description: "Structured cap. Embroidery is the recommended finish.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 4000,
      specifications: "embroidery,vinyl",
      images: [img("https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80", "Cap")],
      variants: [],
      inventory: 100,
    },
    {
      name: "Branded notebook",
      slug: "branded-notebook",
      description: "A5 notebook with UV or foil-ready cover for corporate gifts.",
      brand: "Nofiano Print",
      categoryId: cats.branding,
      channel: "MARKETPLACE" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 2200,
      specifications: "uv,screen",
      images: [img("https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=1200&q=80", "Notebook")],
      variants: [],
      inventory: 200,
    },
    {
      name: "Pineapples",
      slug: "pineapples",
      description: "Sweet seasonal pineapples from partner farms.",
      categoryId: cats.fruits,
      channel: "FARM_FRESH" as const,
      availability: "AVAILABLE" as const,
      pricePesewas: 1200,
      unit: "piece",
      images: [img("https://images.unsplash.com/photo-1550258987-190ea7042156?auto=format&fit=crop&w=1200&q=80", "Pineapples")],
      variants: [
        { name: "Per piece", pricePesewas: 1200, unit: "piece", stock: 80, attributes: "unit:piece" },
        { name: "Dozen", pricePesewas: 13000, unit: "dozen", stock: 10, attributes: "unit:dozen" },
      ],
      inventory: 90,
    },
  ];

  for (const p of products) {
    const created = await db.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        specifications: "specifications" in p ? p.specifications : undefined,
        brand: "brand" in p ? p.brand : undefined,
        categoryId: p.categoryId,
        channel: p.channel,
        availability: p.availability,
        pricePesewas: p.pricePesewas,
        compareAtPesewas: "compareAtPesewas" in p ? p.compareAtPesewas : undefined,
        featured: "featured" in p ? Boolean(p.featured) : false,
        paymentModel: "paymentModel" in p ? p.paymentModel : "FULL",
        depositPercent: "depositPercent" in p ? p.depositPercent : 100,
        minOrderQty: "minOrderQty" in p ? p.minOrderQty : 1,
        shipmentId: "shipmentId" in p ? p.shipmentId : undefined,
        estimatedArrival: "estimatedArrival" in p ? p.estimatedArrival : undefined,
        preOrderClosesAt: "preOrderClosesAt" in p ? p.preOrderClosesAt : undefined,
        unit: "unit" in p ? p.unit : "piece",
        farmNotes: "farmNotes" in p ? p.farmNotes : undefined,
        images: { create: p.images },
        variants: {
          create: p.variants.map((v) => ({
            ...v,
            available: true,
          })),
        },
        inventory: { create: { quantity: p.inventory, lowStockAt: 5 } },
      },
    });
    if (created.shipmentId) {
      await db.shipmentProduct.create({
        data: { shipmentId: created.shipmentId, productId: created.id },
      });
    }
  }

  await db.deliveryZone.createMany({
    data: [
      { name: "Accra Central", feePesewas: 2500 },
      { name: "East Legon / Airport", feePesewas: 3500 },
      { name: "Tema", feePesewas: 4500 },
      { name: "Kumasi", feePesewas: 8000, nationwide: true },
      { name: "Other regions", feePesewas: 12000, nationwide: true },
    ],
  });

  await db.pickupLocation.create({
    data: {
      name: "Nofiano Farm Collection Point",
      address: "Nofiano Farm, off Dodowa Road",
      city: "Accra",
      hours: "Sat 8:00–14:00",
    },
  });

  await db.farmSlot.createMany({
    data: [
      { date: later(2), label: "Wednesday delivery", cutoffHour: 18, capacity: 40, kind: "delivery" },
      { date: later(4), label: "Friday delivery", cutoffHour: 18, capacity: 40, kind: "delivery" },
      { date: later(5), label: "Saturday farm collection", cutoffHour: 12, capacity: 60, kind: "pickup" },
    ],
  });

  await db.coupon.create({
    data: {
      code: "WELCOME10",
      description: "10% off ready-stock subtotal",
      percentOff: 10,
      minSpendPesewas: 20000,
    },
  });

  await db.setting.createMany({
    data: [
      { key: "currency", value: "GHS" },
      { key: "country", value: "GH" },
      { key: "pay_on_delivery_farm", value: "false" },
      { key: "guest_checkout", value: "true" },
    ],
  });

  const tomatoes = await db.product.findUniqueOrThrow({ where: { slug: "fresh-tomatoes" } });
  const phone = await db.product.findUniqueOrThrow({ where: { slug: "samsung-galaxy-a35" } });
  const tee = await db.product.findUniqueOrThrow({ where: { slug: "branded-cotton-tshirt" } });
  await db.review.createMany({
    data: [
      {
        productId: tomatoes.id,
        userId: customer.id,
        rating: 5,
        title: "Properly ripe",
        body: "Ordered a basket for the weekend. Fresh, not the pale supermarket kind.",
        verified: true,
      },
      {
        productId: phone.id,
        userId: customer.id,
        rating: 4,
        title: "Solid daily phone",
        body: "Battery lasts and delivery was two days in Accra.",
        verified: true,
      },
      {
        productId: tee.id,
        userId: customer.id,
        rating: 5,
        title: "Clean print",
        body: "DTG logo came out sharp. Ordered 12 for the shop.",
        verified: true,
      },
    ],
  });

  await db.notification.create({
    data: {
      userId: customer.id,
      title: "Welcome to Nofiano",
      body: "Whatever you need, we can source it.",
      type: "system",
    },
  });

  console.log("Seeded Nofiano. Demo logins: admin@nofiano.com / ama@nofiano.com password Nofiano123!");
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
