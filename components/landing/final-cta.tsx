import Link from "next/link"

import { PrimaryLink } from "@/components/primary-link"

export function FinalCta({
  showMembershipLink = true,
}: {
  showMembershipLink?: boolean
}) {
  return (
    <section id="cierre" className="scroll-mt-28 bg-teal-deep text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-amber uppercase">
          Hasta el 31 de diciembre de 2026
        </p>
        <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">
          El curso lo empiezas hoy. La membresía tiene fecha.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-paper">
          Las certificaciones son gratis. La membresía cuesta $50.00 MXN el
          primer mes y $350.00 MXN el segundo. Esa promoción cierra el 31 de
          diciembre de 2026.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/cursos" tone="paper">
            Ver certificaciones
          </PrimaryLink>
          {showMembershipLink ? (
            <Link
              href="/membresia"
              className="inline-flex items-center justify-center rounded-full border border-paper px-5 py-3 text-sm font-semibold text-paper hover:bg-paper hover:text-ink"
            >
              Ver la membresía
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
