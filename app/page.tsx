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
    "CALMECAC: certificaciones gratis y una membresía de $50.00 MXN el primer mes y $350.00 MXN el segundo.",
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
