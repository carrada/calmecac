import type { Metadata } from "next"

import { Proof } from "@/components/landing/proof"
import { Solution } from "@/components/landing/solution"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Cómo funciona",
  description:
    "Las certificaciones de CALMECAC son gratis. Avanzas por unidades cortas y un examen al cierre de cada módulo. La membresía abre la red, los eventos y la asesoría.",
  path: "/como-funciona",
})

export default function HowItWorksPage() {
  return (
    <>
      <Solution asPage showMembership={false} />
      <Proof />
    </>
  )
}
