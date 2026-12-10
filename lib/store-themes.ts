export type StoreTheme = {
  id: string;
  name: string;
  tagline: string;
  headline: string;
  mood: "light" | "dark";
  canvas: string;
  header: string;
  panel: string;
  image: string;
  colors: string[];
};

export const STORE_THEMES: StoreTheme[] = [
  {
    id: "marketplace",
    name: "Marketplace Sun",
    tagline: "Jumia-style orange shop",
    headline: "Shop Ghana today",
    mood: "light",
    canvas: "#f4f6f8",
    header: "#ffffff",
    panel: "#fff7ed",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    colors: ["#f68b1e", "#ef4444", "#0f172a", "#16813d", "#2563eb"],
  },
  {
    id: "harvest",
    name: "Farm Harvest",
    tagline: "Produce and live chicken",
    headline: "Farm Fresh this week",
    mood: "light",
    canvas: "#f4f7f2",
    header: "#ffffff",
    panel: "#ecfdf3",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
    colors: ["#16813d", "#365314", "#ca8a04", "#f68b1e", "#0f172a"],
  },
  {
    id: "studio",
    name: "Branding Studio",
    tagline: "Print desk and merch",
    headline: "Wear your brand",
    mood: "light",
    canvas: "#f8f5f2",
    header: "#ffffff",
    panel: "#fff1e6",
    image: "https://images.unsplash.com/photo-1523381295812-3d2686fc2497?auto=format&fit=crop&w=800&q=80",
    colors: ["#f97316", "#fb7185", "#111827", "#eab308", "#7c3aed"],
  },
  {
    id: "coastal",
    name: "Accra Coastal",
    tagline: "Sand, sea and shop",
    headline: "Crafted for you",
    mood: "light",
    canvas: "#f3f7fb",
    header: "#ffffff",
    panel: "#e0f2fe",
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=80",
    colors: ["#0ea5e9", "#0369a1", "#f59e0b", "#111827", "#f68b1e"],
  },
  {
    id: "linen",
    name: "Soft Linen",
    tagline: "Home and living",
    headline: "Home accessories",
    mood: "light",
    canvas: "#f7f4ef",
    header: "#ffffff",
    panel: "#f3efe6",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    colors: ["#d97706", "#b45309", "#44403c", "#0d9488", "#f68b1e"],
  },
  {
    id: "botanical",
    name: "Botanical Market",
    tagline: "Greens and spices",
    headline: "Discover the farm",
    mood: "light",
    canvas: "#f3f6f1",
    header: "#ffffff",
    panel: "#ecfccb",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    colors: ["#4d7c0f", "#365314", "#a16207", "#166534", "#f68b1e"],
  },
  {
    id: "night",
    name: "Night Market",
    tagline: "Dark storefront",
    headline: "Light for your home",
    mood: "dark",
    canvas: "#111111",
    header: "#0b0b0b",
    panel: "#1c1917",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80",
    colors: ["#f68b1e", "#f59e0b", "#fafafa", "#22c55e", "#fb7185"],
  },
  {
    id: "goldstreet",
    name: "Gold Street",
    tagline: "Watches and luxury",
    headline: "Exclusive and timeless",
    mood: "dark",
    canvas: "#0c0c0c",
    header: "#000000",
    panel: "#171717",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    colors: ["#d4af37", "#f68b1e", "#fafafa", "#b45309", "#78716c"],
  },
  {
    id: "berry",
    name: "Berry Market",
    tagline: "Fashion drops",
    headline: "Wake up your style",
    mood: "light",
    canvas: "#fdf4f8",
    header: "#ffffff",
    panel: "#fce7f3",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    colors: ["#ec4899", "#f43f5e", "#111827", "#f68b1e", "#8b5cf6"],
  },
  {
    id: "motor",
    name: "Motor Desk",
    tagline: "Autos and gear",
    headline: "The professional ride",
    mood: "light",
    canvas: "#eef1f4",
    header: "#ffffff",
    panel: "#e2e8f0",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80",
    colors: ["#1d4ed8", "#0f172a", "#f68b1e", "#64748b", "#16a34a"],
  },
];

export type ThemeChoice = { id: string; color: string };

export const DEFAULT_THEME: ThemeChoice = { id: "marketplace", color: "#f68b1e" };

export function resolveTheme(choice?: Partial<ThemeChoice> | null) {
  const theme = STORE_THEMES.find((t) => t.id === choice?.id) ?? STORE_THEMES[0];
  const color = theme.colors.includes(choice?.color || "") ? choice!.color : theme.colors[0];
  return { theme, color };
}

export function darkenHex(hex: string, amount = 0.16) {
  const raw = hex.replace("#", "");
  const n = parseInt(raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw, 16);
  const r = Math.max(0, Math.round(((n >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.round(((n >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.round((n & 255) * (1 - amount)));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function softHex(hex: string) {
  return `${hex}22`;
}
