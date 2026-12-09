import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { site } from "@/lib/seo";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#f68b1e" },
  ],
  colorScheme: "light",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nofiano | Online Shopping in Ghana",
    template: "%s | Nofiano",
  },
  description: site.description,
  applicationName: "Nofiano",
  appleWebApp: {
    capable: true,
    title: "Nofiano",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
  openGraph: {
    title: "Nofiano",
    description: site.description,
    siteName: "Nofiano",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH">
      <body className={`${outfit.variable} min-h-dvh bg-page antialiased`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
