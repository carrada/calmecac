import { catalogCourses } from "@/lib/lms/catalog"

import {
  absoluteUrl,
  faqs,
  membershipBenefits,
  organizationId,
  siteDescription,
  siteName,
  siteUrl,
  supportEmail,
  websiteId,
} from "./site"

type UnitOutline = {
  title: string
  modules: { title: string }[]
}

export function organizationSchema() {
  return {
    "@type": "EducationalOrganization",
    "@id": organizationId,
    name: siteName,
    url: siteUrl,
    logo: absoluteUrl("/brand/emblem.png"),
    image: absoluteUrl("/brand/wordmark.png"),
    email: supportEmail,
    description: siteDescription,
    slogan: "Certifícate. Conéctate. Destaca.",
    areaServed: [
      { "@type": "Country", name: "México" },
      { "@type": "Place", name: "Zona Metropolitana de México" },
    ],
    knowsLanguage: "es-MX",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: supportEmail,
      availableLanguage: ["es"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "23:00",
      },
    },
  }
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    inLanguage: "es-MX",
    publisher: { "@id": organizationId },
  }
}

export function graph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  }
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    url: siteUrl,
    inLanguage: "es-MX",
    isPartOf: { "@id": websiteId },
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function courseListSchema() {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl("/cursos")}#catalogo`,
    name: "Cursos gratuitos de CALMECAC",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: catalogCourses.length,
    itemListElement: catalogCourses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/cursos/${course.slug}`),
      name: course.title,
    })),
  }
}

export function courseSchema({
  slug,
  title,
  description,
  units = [],
}: {
  slug: string
  title: string
  description: string
  units?: UnitOutline[]
}) {
  const url = absoluteUrl(`/cursos/${slug}`)
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: title,
    description,
    url,
    inLanguage: "es-MX",
    isAccessibleForFree: true,
    provider: { "@id": organizationId },
    educationalCredentialAwarded:
      "Certificación privada de CALMECAC. No es un título oficial ni cuenta con RVOE.",
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "MXN",
      availability: "https://schema.org/InStock",
      category: "Free",
      url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT20H",
      inLanguage: "es-MX",
    },
    ...(units.length > 0
      ? {
          hasPart: units.map((unit, unitIndex) => ({
            "@type": "Course",
            name: `Unidad ${unitIndex + 1}. ${unit.title}`,
            position: unitIndex + 1,
            hasPart: unit.modules.map((module, moduleIndex) => ({
              "@type": "LearningResource",
              name: module.title,
              position: moduleIndex + 1,
              learningResourceType: "Lesson",
              isAccessibleForFree: true,
              inLanguage: "es-MX",
            })),
          })),
        }
      : {}),
  }
}

export function membershipSchema() {
  const url = absoluteUrl("/membresia")
  return {
    "@type": "Product",
    "@id": `${url}#membresia`,
    name: "Membresía CALMECAC",
    description: `${siteDescription} Incluye ${membershipBenefits.join(", ")}.`,
    url,
    brand: { "@type": "Brand", name: siteName },
    category: "Membresía educativa",
    offers: [
      {
        "@type": "Offer",
        name: "Primer mes",
        price: "50.00",
        priceCurrency: "MXN",
        priceValidUntil: "2026-12-31",
        url,
        availability: "https://schema.org/InStock",
        seller: { "@id": organizationId },
      },
      {
        "@type": "Offer",
        name: "Segundo mes",
        price: "350.00",
        priceCurrency: "MXN",
        priceValidUntil: "2026-12-31",
        url,
        availability: "https://schema.org/InStock",
        seller: { "@id": organizationId },
      },
    ],
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function learningResourceSchema({
  name,
  description,
  path,
  courseTitle,
  coursePath,
  kind,
}: {
  name: string
  description: string
  path: string
  courseTitle: string
  coursePath: string
  kind: "reading" | "quiz"
}) {
  return {
    "@type": "LearningResource",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "es-MX",
    isAccessibleForFree: true,
    learningResourceType: kind === "quiz" ? "Quiz" : "Reading",
    provider: { "@id": organizationId },
    isPartOf: {
      "@type": "Course",
      name: courseTitle,
      url: absoluteUrl(coursePath),
    },
  }
}
