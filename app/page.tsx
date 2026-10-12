import type { Metadata } from "next"

import { About } from "@/components/landing/about"
import { FinalCta } from "@/components/landing/final-cta"
import { Hero } from "@/components/landing/hero"
import { Problem } from "@/components/landing/problem"
import { Proof } from "@/components/landing/proof"
import { Solution } from "@/components/landing/solution"
import { Faq } from "@/components/seo/faq"
import { JsonLd } from "@/components/seo/json-ld"
import { courseListSchema, faqSchema, graph } from "@/lib/seo/schema"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: { absolute: "CALMECAC · Certificaciones gratis en finanzas y negocios" },
  description:
    "CALMECAC es la escuela de formación para económico-administrativas en México. Las certificaciones son gratis. La membresía cuesta $50.00 MXN el primer mes y $350.00 MXN el segundo, con promoción hasta el 31 de diciembre de 2026.",
  path: "/",
})

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <Proof />
      <About />
      <Faq />
      <JsonLd data={graph(faqSchema(), courseListSchema())} />
      <FinalCta />
    </>
  )
}
