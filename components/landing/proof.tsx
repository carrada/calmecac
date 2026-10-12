const steps = [
  {
    number: "01",
    title: "Unidad y módulo",
    text: "Avanzas por bloques cortos. Cada lectura cubre una habilidad que puedes usar, no un capítulo para memorizar.",
  },
  {
    number: "02",
    title: "Examen de repaso",
    text: "Al cierre del módulo hay preguntas de opción múltiple. Sirven para confirmar que puedes aplicarlo, no para premiar la asistencia.",
  },
  {
    number: "03",
    title: "Sala real",
    text: "La membresía te sienta en eventos presenciales con gente que ya toma decisiones. El certificado abre la conversación; el contacto la sostiene.",
  },
]

const seats = [
  "Analista financiero",
  "Fundadora en etapa temprana",
  "Egresado de contaduría",
]

export function Proof() {
  return (
    <section id="metodologia" className="scroll-mt-28 bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
          Cómo se estudia
        </p>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-ink sm:text-4xl">
          Método corto. Prueba incluida. Sala después.
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-teal pt-5">
              <p className="font-serif text-2xl text-scarlet">{step.number}</p>
              <h3 className="mt-3 font-serif text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h3 className="font-serif text-2xl text-ink">Voces de la primera generación</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
            Estos tres lugares quedan listos para testimonios reales. Todavía no
            hay citas publicadas.
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {seats.map((seat) => (
              <li key={seat} className="min-h-44 border border-dashed border-line bg-paper p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                  Testimonio próximo
                </p>
                <p className="mt-6 font-serif text-xl text-ink">{seat}</p>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Espacio reservado para una historia concreta de certificación
                  o de un evento presencial.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
