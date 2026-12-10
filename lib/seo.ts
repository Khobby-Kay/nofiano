export const site = {
  name: "Nofiano",
  tagline: "Global Sourcing",
  url: process.env.APP_URL || "http://localhost:3000",
  description:
    "Ghana marketplace with Global Sourcing. Shop electronics, phones, fashion, home, Farm Fresh produce, custom branding and international pre-orders on Nofiano. Paystack payments and Request Anything.",
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
