import { faqs } from "@/lib/seo/site"

export function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-3xl px-5 py-16 lg:py-20">
        <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="cursor-pointer list-none text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span className="mt-1 text-teal group-open:hidden" aria-hidden>
                    +
                  </span>
                  <span className="mt-1 hidden text-teal group-open:inline" aria-hidden>
                    –
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
