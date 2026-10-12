import { ShuffleGrid } from "@/components/landing/shuffle-grid"
import { PrimaryLink } from "@/components/primary-link"

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
            EdTech híbrida · Económico-administrativa
          </p>
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl leading-[1.2] text-ink sm:text-5xl lg:text-[3.4rem]">
            Tu título universitario ya no es suficiente. Conéctate, certifícate y
            destaca
          </h1>
          <h2 className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            Aprende habilidades prácticas a bajo costo y haz networking de verdad:
            certificaciones que puedes usar en el trabajo, y una membresía con
            acceso a cursos y a eventos presenciales de alto nivel.
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryLink href="/cursos">Explorar certificaciones</PrimaryLink>
            <PrimaryLink href="/#membresia" tone="ghost">
              Ver la membresía
            </PrimaryLink>
          </div>
        </div>

        <ShuffleGrid />
      </div>
    </section>
  )
}
