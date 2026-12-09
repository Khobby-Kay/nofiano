export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantId?: string;
  variantName?: string;
  note?: string;
  quantity: number;
  unit: string;
  unitPricePesewas: number;
  channel: "MARKETPLACE" | "PRE_ORDER" | "FARM_FRESH";
  availability: string;
  shipmentId?: string;
  shipmentRef?: string;
  estimatedArrival?: string;
  paymentModel: "FULL" | "DEPOSIT" | "CUSTOM";
  depositPercent: number;
  minOrderQty: number;
};

const KEY = "nofiano-cart";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("nofiano-cart"));
}

export function addToCart(item: CartItem) {
  const items = readCart();
  const idx = items.findIndex(
    (i) =>
      i.productId === item.productId &&
      i.variantId === item.variantId &&
      (i.note || "") === (item.note || ""),
  );
  if (idx >= 0) {
    items[idx].quantity += item.quantity;
  } else {
    items.push(item);
  }
  writeCart(items);
  return items;
}

export function updateQty(productId: string, variantId: string | undefined, quantity: number) {
  const items = readCart()
    .map((i) =>
      i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i,
    )
    .filter((i) => i.quantity > 0);
  writeCart(items);
  return items;
}

export function removeFromCart(productId: string, variantId?: string) {
  const items = readCart().filter(
    (i) => !(i.productId === productId && i.variantId === variantId),
  );
  writeCart(items);
  return items;
}

export function clearCart() {
  writeCart([]);
}

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

export function lineDue(item: CartItem) {
  const total = item.unitPricePesewas * item.quantity;
  if (item.paymentModel === "FULL") return total;
  const percent = item.depositPercent || 100;
  return Math.round((total * percent) / 100);
}

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((s, i) => s + i.unitPricePesewas * i.quantity, 0);
  const dueNow = items.reduce((s, i) => s + lineDue(i), 0);
  return { subtotal, dueNow, balance: subtotal - dueNow };
}

export function groupCart(items: CartItem[]) {
  const ready = items.filter((i) => i.channel === "MARKETPLACE");
  const farm = items.filter((i) => i.channel === "FARM_FRESH");
  const preByShipment = new Map<string, CartItem[]>();
  for (const item of items.filter((i) => i.channel === "PRE_ORDER")) {
    const key = item.shipmentRef || "Unassigned shipment";
    preByShipment.set(key, [...(preByShipment.get(key) ?? []), item]);
  }
  return { ready, farm, preByShipment };
}
