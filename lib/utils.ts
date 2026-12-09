import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(pesewas: number, currency = "GHS") {
  const amount = pesewas / 100;
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function pesewas(amount: number) {
  return Math.round(amount * 100);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function orderReference() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `NF-${n}`;
}

export function requestReference() {
  const n = Math.floor(10000 + Math.random() * 90000);
  return `SR-${n}`;
}

export function paymentReference() {
  return `PAY-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
}

export function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function availabilityLabel(value: string) {
  const map: Record<string, string> = {
    AVAILABLE: "In stock",
    PRE_ORDER: "Pre-order",
    COMING_SOON: "Coming soon",
    OUT_OF_STOCK: "Out of stock",
    REQUEST_ONLY: "Request only",
  };
  return map[value] ?? value;
}

export function shipmentStatusLabel(value: string) {
  const map: Record<string, string> = {
    PRE_ORDER_OPEN: "Pre-order open",
    PRE_ORDER_CLOSED: "Pre-order closed",
    SOURCING: "Sourcing",
    DISPATCHED: "Dispatched",
    IN_TRANSIT: "In transit",
    ARRIVED: "Arrived in Ghana",
    READY: "Ready for collection / delivery",
    COMPLETED: "Completed",
  };
  return map[value] ?? value;
}

export function discountPercent(pricePesewas: number, compareAtPesewas?: number | null) {
  if (!compareAtPesewas || compareAtPesewas <= pricePesewas) return 0;
  return Math.round(((compareAtPesewas - pricePesewas) / compareAtPesewas) * 100);
}

export function avgRating(reviews: { rating: number }[]) {
  if (!reviews.length) return null;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}
