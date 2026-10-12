import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/seo/site"

const disallow = [
  "/cuenta",
  "/ingresar",
  "/registro",
  "/auth/",
  "/agradecimiento",
  "/cursos/*/iniciar",
]

const citationBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: citationBots, allow: "/", disallow },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  }
}
