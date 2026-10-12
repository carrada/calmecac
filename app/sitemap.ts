import type { MetadataRoute } from "next"

import { catalogCourses } from "@/lib/lms/catalog"
import { listCourses } from "@/lib/lms/courses"
import { absoluteUrl } from "@/lib/seo/site"

const updated = new Date("2026-10-12")

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: updated, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/cursos"), lastModified: updated, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/membresia"), lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/como-funciona"), lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/quienes-somos"), lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/como-estudiar"), lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/reglas-del-examen"), lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/soporte"), lastModified: updated, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/aviso-legal"), lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/aviso-de-privacidad"), lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
  ]

  for (const course of catalogCourses) {
    pages.push({
      url: absoluteUrl(`/cursos/${course.slug}`),
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  }

  for (const course of listCourses()) {
    for (const unit of course.units) {
      for (const module of unit.modules) {
        for (const section of module.sections) {
          if (section.kind === "quiz") continue
          pages.push({
            url: absoluteUrl(
              `/cursos/${course.slug}/${unit.slug}/${module.slug}/${section.slug}`,
            ),
            lastModified: updated,
            changeFrequency: "monthly",
            priority: 0.4,
          })
        }
      }
    }
  }

  return pages
}
