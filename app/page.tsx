import type { Metadata } from "next"

import { About } from "@/components/landing/about"
import { FinalCta } from "@/components/landing/final-cta"
import { Hero } from "@/components/landing/hero"
import { Problem } from "@/components/landing/problem"
import { Proof } from "@/components/landing/proof"
import { Solution } from "@/components/landing/solution"

export const metadata: Metadata = {
  title: { absolute: "CALMECAC" },
  description:
    "Certificaciones prácticas a bajo costo y una membresía con cursos y networking presencial para el área económico-administrativa.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <Proof />
      <About />
      <FinalCta />
    </>
  )
}
