import type { Metadata } from "next"

import { FinalCta } from "@/components/landing/final-cta"
import { MembershipOffer } from "@/components/landing/membership-offer"
import { JsonLd } from "@/components/seo/json-ld"
import { graph, membershipSchema } from "@/lib/seo/schema"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Membresía",
  description:
    "Membresía CALMECAC: $50.00 MXN el primer mes y $350.00 MXN el segundo. Promoción válida hasta el 31 de diciembre de 2026. Incluye la red, eventos, visitas y asesoría 1:1.",
  path: "/membresia",
})

export default function MembershipPage() {
  return (
    <>
      <JsonLd data={graph(membershipSchema())} />
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <MembershipOffer asPage />
      </div>
      <FinalCta showMembershipLink={false} />
    </>
  )
}
