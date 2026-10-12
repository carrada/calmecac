import { MembershipOffer } from "@/components/landing/membership-offer"
import { PrimaryLink } from "@/components/primary-link"

const courses = [
  "Empiezas cuando quieras, sin pagar el curso.",
  "Avanzas por lecturas cortas y un examen al cierre de cada módulo.",
  "El avance queda en tu cuenta cuando entras.",
  "Sales con una credencial de lo que sabes hacer.",
]

export function Solution({
  asPage = false,
  showMembership = true,
}: {
  asPage?: boolean
  showMembership?: boolean
}) {
  const Title = asPage ? "h1" : "h2"

  return (
    <section id="modelo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
          Cómo funciona
        </p>
        <Title className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-ink sm:text-4xl">
          El curso es gratis. La membresía es una.
        </Title>
        <div
          className={`mt-10 grid gap-6 ${
            showMembership
              ? "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              : ""
          }`}
        >
          <article className="flex flex-col border border-line bg-paper p-7 sm:p-8">
            <p className="w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.18em] text-ink uppercase">
              Sin costo
            </p>
            <h3 className="mt-3 font-serif text-3xl text-ink">Certificaciones</h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Abres una habilidad, la practicas y compruebas que la entiendes.
              No hay cuota de inscripción.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink">
              {courses.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-scarlet" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrimaryLink href="/cursos">Ver certificaciones</PrimaryLink>
            </div>
          </article>

          {showMembership ? <MembershipOffer /> : null}
        </div>
      </div>
    </section>
  )
}
