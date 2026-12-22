import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Om Jade",
    short_name: "Om Jade",
    description: "Real AI, built and explained by Om Jade.",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#0E0E0E",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
