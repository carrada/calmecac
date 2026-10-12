import type { Metadata } from "next"

import { About } from "@/components/landing/about"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Quiénes somos",
  description:
    "CALMECAC toma su nombre de las escuelas náhuatl de alta formación. Prepara a estudiantes de económico-administrativas en México, con atención a comunidades rurales e indígenas.",
  path: "/quienes-somos",
})

export default function AboutPage() {
  return <About asPage />
}
