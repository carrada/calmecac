import type { Metadata } from "next"

export const siteUrl = "https://www.calmecacmexico.org"

export const siteName = "CALMECAC"

export const organizationId = `${siteUrl}/#organization`

export const websiteId = `${siteUrl}/#website`

export const supportEmail = "calmecacoficial@gmail.com"

export const siteDescription =
  "CALMECAC es la escuela de formación para económico-administrativas en México. Las certificaciones son gratis. La membresía cuesta $50.00 MXN el primer mes y $350.00 MXN el segundo, con promoción hasta el 31 de diciembre de 2026."

export const membershipBenefits = [
  "Certificaciones gratuitas",
  "Acceso a la red oficial CALMECAC",
  "Eventos de networking exclusivos para estudiantes",
  "Cursos y talleres presenciales exclusivos",
  "Visitas guiadas a recintos y universidades",
  "Networking de primer nivel",
  "Asesoría personal 1:1 para mejorar tu marca personal",
  "Invitación exclusiva a formar parte del equipo interno de CALMECAC",
  "Preferencia de lugar en convocatorias y en eventos exclusivos",
  "Soporte de lunes a domingo, de 7:00 a. m. a 11:00 p. m.",
] as const

export const faqs = [
  {
    question: "¿Qué es CALMECAC?",
    answer:
      "CALMECAC es una escuela de formación para estudiantes de áreas económico-administrativas en México. El nombre viene de las antiguas escuelas náhuatl de alta formación. Ofrece certificaciones en línea gratis y una membresía para la red, los eventos y la asesoría.",
  },
  {
    question: "¿Los cursos de CALMECAC tienen costo?",
    answer:
      "No. Las certificaciones publicadas son gratis y no tienen cuota de inscripción.",
  },
  {
    question: "¿Qué cursos están abiertos?",
    answer:
      "Hoy están abiertos tres: Piensa como un CFO: Estrategia y Toma de Decisiones; Impacto de la Inteligencia Artificial en las Finanzas y Negocios; y Psicología de los Mercados: Economía Narrativa y Finanzas Conductuales. El catálogo sigue creciendo.",
  },
  {
    question: "¿Cuánto cuesta la membresía de CALMECAC?",
    answer:
      "Durante la promoción vigente hasta el 31 de diciembre de 2026, la membresía cuesta $50.00 MXN el primer mes y $350.00 MXN el segundo.",
  },
  {
    question: "¿Qué incluye la membresía?",
    answer:
      "Incluye certificaciones gratuitas, la red oficial, eventos de networking, cursos y talleres presenciales, visitas guiadas, asesoría personal 1:1 de marca personal, invitación al equipo interno, preferencia en convocatorias y eventos, y soporte de lunes a domingo, de 7:00 a. m. a 11:00 p. m.",
  },
  {
    question: "¿La certificación de CALMECAC es un título oficial?",
    answer:
      "No. Es una credencial privada de CALMECAC. No es título, diploma ni grado, y no implica por sí misma reconocimiento de validez oficial de estudios (RVOE) ni aval de la Secretaría de Educación Pública.",
  },
  {
    question: "¿Cómo es el examen de un curso?",
    answer:
      "Cada examen muestra una pregunta a la vez, con 45 segundos, y se cierra si sales de la página tres veces. Para aprobar hace falta el 70% de las respuestas.",
  },
  {
    question: "¿Cómo contacto al soporte de CALMECAC?",
    answer:
      "Escribe a calmecacoficial@gmail.com de lunes a domingo, de 7:00 a. m. a 11:00 p. m.",
  },
] as const

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString()
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: Metadata["title"]
  description: string
  path: string
  index?: boolean
}): Metadata {
  const url = absoluteUrl(path)
  const label = typeof title === "string" ? title : undefined
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "es-MX": url },
    },
    openGraph: {
      title: label,
      description,
      url,
      siteName,
      locale: "es_MX",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: label,
      description,
    },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true } }
      : { index: false, follow: false },
  }
}
