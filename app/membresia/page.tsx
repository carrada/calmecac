import type { Metadata } from "next"

import { FinalCta } from "@/components/landing/final-cta"
import { MembershipOffer } from "@/components/landing/membership-offer"

export const metadata: Metadata = {
  title: "Membresía",
  description:
    "Membresía CALMECAC: $50.00 MXN el primer mes y $350.00 MXN el segundo. Promoción válida hasta el 31 de diciembre de 2026.",
}

export default function MembershipPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <MembershipOffer asPage />
      </div>
      <FinalCta showMembershipLink={false} />
    </>
  )
}
