export const site = {
  name: "Nofiano",
  tagline: "Online shopping in Ghana | Electronics, Fashion, Farm Fresh & Branding",
  url: process.env.APP_URL || "http://localhost:3000",
  description:
    "Shop electronics, phones, fashion, home, Farm Fresh produce, custom branding and international pre-orders on Nofiano. Ghana delivery, Paystack payments, and Request Anything sourcing.",
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
