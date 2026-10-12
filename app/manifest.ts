import type { MetadataRoute } from "next"

import { siteDescription, siteName } from "@/lib/seo/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CALMECAC · Escuela de formación",
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f8f7",
    theme_color: "#008080",
    lang: "es-MX",
    icons: [
      {
        src: "/brand/emblem.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}
