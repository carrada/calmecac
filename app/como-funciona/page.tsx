import type { Metadata } from "next"

import { Proof } from "@/components/landing/proof"
import { Solution } from "@/components/landing/solution"

export const metadata: Metadata = {
  title: "Cómo funciona",
  description:
    "Las certificaciones de CALMECAC son gratis. Avanzas por unidades cortas y un examen al cierre de cada módulo.",
}

export default function HowItWorksPage() {
  return (
    <>
      <Solution asPage showMembership={false} />
      <Proof showVoices={false} />
    </>
  )
}
