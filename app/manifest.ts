import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nofiano",
    short_name: "Nofiano",
    description: "Global Sourcing — shop electronics, fashion, Farm Fresh and branded merch in Ghana on Nofiano.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ff7d24",
    orientation: "portrait-primary",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
