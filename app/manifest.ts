import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nofiano",
    short_name: "Nofiano",
    description: "Online shopping in Ghana — electronics, fashion, Farm Fresh, branding and pre-orders.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f68b1e",
    orientation: "portrait-primary",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
