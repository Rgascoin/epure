import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getTool } from "@/lib/tools";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    lang: "fr-FR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2ede4",
    theme_color: "#1b1712",
    categories: ["food", "lifestyle"],
    // Long-press on the installed icon: straight to what is used with wet hands.
    shortcuts: [
      {
        name: "Minuteur de cuisine",
        short_name: "Minuteur",
        url: getTool("minuteur").path,
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Toutes les recettes",
        short_name: "Recettes",
        url: "/recettes",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
