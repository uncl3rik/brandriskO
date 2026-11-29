import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BrandRisk",
    short_name: "BrandRisk",
    description: "Se aktuell brandrisk och status för eldningsförbud på din plats i Sverige.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7f2",
    theme_color: "#fffefb",
    icons: [
      { src: "/icon-192.png?v=5", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=5", sizes: "512x512", type: "image/png" },
    ],
  };
}
