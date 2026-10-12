const points = [
  "El mercado está saturado de títulos iguales. El currículum ya no distingue.",
  "Faltan habilidades técnicas —lectura financiera, datos, criterio— que el puesto ya pide.",
  "Sin contactos, el talento se queda invisible para quien decide.",
  "El diplomado de siempre llega tarde. Aquí el curso es gratis y el costo de la red está escrito.",
]

export function Problem({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2"

  return (
    <section id="problema" className="bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
            El problema
          </p>
          <Title className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            El título te puso en la fila. No te saca de ella.
          </Title>
          <p className="mt-5 text-base leading-7 text-ink-soft">
            En económico-administrativas, la teoría ya es el mínimo. Quien
            contrata busca a alguien que sepa hacer y que llegue recomendado.
          </p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {points.map((point) => (
            <li key={point} className="flex gap-4 py-4 text-base leading-7 text-ink">
              <span className="mt-2 size-2 shrink-0 bg-scarlet" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
