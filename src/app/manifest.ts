import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// The old webmanifest had an empty name.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.shortRole}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6f3",
    theme_color: "#f5f6f3",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
