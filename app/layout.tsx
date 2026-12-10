import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Preloader } from "@/components/preloader";
import { site } from "@/lib/seo";
import { getStoreThemeChoice } from "@/lib/store-theme";
import { darkenHex, resolveTheme, softHex } from "@/lib/store-themes";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#ff7d24" },
  ],
  colorScheme: "light",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nofiano | Global Sourcing",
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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { color } = resolveTheme(await getStoreThemeChoice());
  const themeVars = {
    "--color-brand": color,
    "--color-brand-dark": darkenHex(color),
    "--color-gold": color,
    "--color-gold-soft": softHex(color),
  } as React.CSSProperties;

  return (
    <html lang="en-GH" className={nunito.variable} data-scroll-behavior="smooth" style={themeVars}>
      <body className={`${nunito.className} min-h-dvh bg-page antialiased`}>
        <Preloader />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
