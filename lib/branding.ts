export const PRINT_METHODS = [
  {
    id: "screen",
    name: "Screen Print",
    short: "Best for bulk orders and solid-colour logos.",
    surchargePesewas: 0,
    minQty: 20,
    surfaces: ["apparel", "bags"],
  },
  {
    id: "dtg",
    name: "DTG Digital Print",
    short: "Full-colour photos on cotton. No minimum.",
    surchargePesewas: 1500,
    minQty: 1,
    surfaces: ["apparel"],
  },
  {
    id: "vinyl",
    name: "Vinyl Heat Transfer",
    short: "Names, numbers and simple logos.",
    surchargePesewas: 800,
    minQty: 5,
    surfaces: ["apparel", "bags"],
  },
  {
    id: "embroidery",
    name: "Embroidery",
    short: "Premium stitched logos on polos, caps and hoodies.",
    surchargePesewas: 2500,
    minQty: 6,
    surfaces: ["apparel", "caps"],
  },
  {
    id: "sublimation",
    name: "Sublimation",
    short: "Wrap-around colour on mugs, tumblers and polyester.",
    surchargePesewas: 1200,
    minQty: 1,
    surfaces: ["drinkware", "polyester"],
  },
  {
    id: "uv",
    name: "UV Print",
    short: "Durable print on hard goods: cups, pens, notebooks.",
    surchargePesewas: 1800,
    minQty: 1,
    surfaces: ["drinkware", "hard"],
  },
] as const;

export type PrintMethodId = (typeof PRINT_METHODS)[number]["id"];

export const BRANDING_SIZES = ["S", "M", "L", "XL", "2XL"] as const;
export const BRANDING_COLORS = ["White", "Black", "Orange", "Navy", "Grey"] as const;
