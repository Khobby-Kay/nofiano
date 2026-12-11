import { appUrl } from "./app-url";

export const site = {
  name: "Nofiano",
  tagline: "Global Sourcing",
  get url() {
    return appUrl();
  },
  description:
    "Ghana marketplace with Global Sourcing. Shop electronics, phones, fashion, home, Farm Fresh produce, custom branding and international pre-orders on Nofiano. Paystack payments and Request Anything.",
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
