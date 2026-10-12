const steps = [
  {
    title: "Una página por sección",
    text: "Lees ese apartado y sigues al siguiente. No tienes que ver el módulo entero de un jalón.",
  },
  {
    title: "Marcas la lectura",
    text: "Al cerrar el módulo, indicas que ya lo estudiaste. Esa marca es aparte del examen.",
  },
  {
    title: "El examen va al final",
    text: "Sale una pregunta, con 45 segundos. Si dejas la página tres veces, el intento se cierra.",
  },
  {
    title: "El avance queda en tu cuenta",
    text: "Iniciar curso pide que entres. Antes de la primera sección te dice cómo estudiar y las reglas.",
  },
]

export function CourseHow() {
  return (
    <section className="mt-8 max-w-2xl">
      <h2 className="font-serif text-2xl text-ink">Así funciona un curso</h2>
      <ol className="mt-5 space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 border-t border-line pt-4">
            <span className="font-serif text-xl text-scarlet">{index + 1}</span>
            <span>
              <span className="block font-semibold text-ink">{step.title}</span>
              <span className="mt-1 block text-sm leading-6 text-ink-soft">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
