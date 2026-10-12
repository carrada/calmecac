import { PrimaryLink } from "@/components/primary-link"

export function FinalCta() {
  return (
    <section id="cierre" className="scroll-mt-28 bg-teal-deep text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-amber uppercase">
          Cupo
        </p>
        <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">
          Las certificaciones puedes empezarlas hoy. El lugar en el evento, no.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-paper">
          Cada sede presencial tiene plazas limitadas. Cuando una sala se llena
          —incluida una de alto nivel, como la Cámara de Diputados— la siguiente
          fecha no depende de ti. Los cursos siguen abiertos; los eventos, no.
        </p>
        <div className="mt-8">
          <PrimaryLink href="/cursos" tone="paper">
            Explorar certificaciones
          </PrimaryLink>
        </div>
      </div>
    </section>
  )
}
