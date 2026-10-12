import { PrimaryLink } from "@/components/primary-link"

const lowTicket = [
  "Cursos cortos, organizados por habilidad y no por semestre.",
  "Lectura aplicada y examen de repaso al cierre de cada módulo.",
  "Precio de entrada bajo: certificas sin endeudarte.",
  "Una credencial que habla de lo que sabes hacer.",
]

const premium = [
  "Acceso a todos los cursos, los de ahora y los que se sumen.",
  "Eventos presenciales de networking en sedes de alto nivel.",
  "Pases para invitar a un colega o a un amigo.",
  "Una red que sigue después del examen.",
]

export function Solution() {
  return (
    <section id="modelo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
          El modelo
        </p>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-ink sm:text-4xl">
          Dos puertas. La misma exigencia práctica.
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col border border-line bg-paper p-7 sm:p-8">
            <p className="w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.18em] text-ink uppercase">
              Low-ticket
            </p>
            <h3 className="mt-3 font-serif text-3xl text-ink">
              Certificaciones rápidas
            </h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Entras por una habilidad concreta, avanzas por unidades y sales
              con un examen que demuestra criterio.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink">
              {lowTicket.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-scarlet" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrimaryLink href="/cursos/piensa-como-un-cfo">
                Ver Piensa como un CFO
              </PrimaryLink>
            </div>
          </article>

          <article
            id="membresia"
            className="flex scroll-mt-28 flex-col bg-teal-deep p-7 text-paper sm:p-8"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">
              Premium
            </p>
            <h3 className="mt-3 font-serif text-3xl">Membresía</h3>
            <p className="mt-3 text-sm leading-6 text-paper">
              Todos los cursos, más el acceso a salas donde el contacto vale
              más que otra línea en el CV. Incluye pases para llevar a alguien.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-6">
              {premium.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-amber" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrimaryLink href="/#cierre" tone="paper">
                Quiero la membresía
              </PrimaryLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
