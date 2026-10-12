"use client"

import Link from "next/link"
import { useState } from "react"

const tools = [
  {
    title: "Cuaderno",
    text: "Una página por unidad. Arriba el nombre. Abajo, con tus palabras, qué decisión te permite tomar.",
  },
  {
    title: "Lápiz o pluma",
    text: "El lápiz sirve mientras corriges. La pluma sirve cuando ya puedes decirlo sin mirar la pantalla. Escribir a mano es el estudio.",
  },
  {
    title: "Pizarrón",
    text: "Úsalo para un flujo, una comparación o una fórmula. Si no cabe de un vistazo, todavía no la entendiste.",
  },
]

const studySteps = [
  "Lee un bloque corto. Solo ese.",
  "Tapa la pantalla.",
  "Escribe o dibuja qué harías con esa idea, sin mirar.",
  "Destapa y corrige únicamente lo que no cuadró.",
  "Al cerrar la unidad, explícala en voz alta desde el cuaderno o el pizarrón.",
]

const rules = [
  {
    title: "45 segundos por pregunta",
    text: "El reloj no se pausa. Si ya lo escribiste en el cuaderno, alcanza para leer y elegir. Si tienes que fotografiar la pregunta y esperar a que una IA la responda, no alcanza. Al llegar a cero, esa pregunta queda en blanco.",
  },
  {
    title: "Una pregunta en la pantalla",
    text: "No ves el examen completo. Cada pregunta sale sola.",
  },
  {
    title: "Salir de la página cuenta",
    text: "Cambiar de pestaña, abrir otra aplicación o dejar el examen en segundo plano es una salida. A la tercera, el examen se cierra. Ese intento no aprueba y no muestra las respuestas.",
  },
  {
    title: "El orden cambia",
    text: "Las preguntas y las opciones salen en distinto orden en cada intento. “La 5 es la B” no sirve en tu pantalla.",
  },
]

const nextButtonClass =
  "inline-flex w-full items-center justify-center rounded-full bg-scarlet px-8 py-4 text-lg font-semibold text-ink hover:bg-amber sm:w-auto"

export function CourseStartFlow({
  title,
  firstHref,
  courseHref,
}: {
  title: string
  firstHref: string | null
  courseHref: string
}) {
  const [step, setStep] = useState<0 | 1>(0)

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        {title}
      </p>
      <p className="mt-4 text-sm font-semibold text-ink">Paso {step + 1} de 2</p>
      {step === 0 ? <StudyStep /> : <RulesStep opensCourse={Boolean(firstHref)} />}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {step === 1 ? (
          <button
            type="button"
            onClick={() => setStep(0)}
            className="text-sm font-semibold text-ink-soft hover:text-ink"
          >
            ← Cómo estudiar
          </button>
        ) : (
          <span />
        )}
        {step === 0 ? (
          <button type="button" onClick={() => setStep(1)} className={nextButtonClass}>
            Siguiente
          </button>
        ) : firstHref ? (
          <Link href={firstHref} className={nextButtonClass}>
            Siguiente
          </Link>
        ) : (
          <Link href={courseHref} className={nextButtonClass}>
            Volver al curso
          </Link>
        )}
      </div>
    </article>
  )
}

function StudyStep() {
  return (
    <>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Estudia con cuaderno, pluma o pizarrón
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        La certificación se queda si la puedes reconstruir sin la pantalla. Leer
        y subrayar no alcanza: en el examen hay una pregunta, 45 segundos y no
        puedes ir a buscarla a otra pestaña.
      </p>
      <ul className="mt-8 space-y-5">
        {tools.map((tool) => (
          <li key={tool.title} className="border-t border-line pt-5">
            <h2 className="font-serif text-2xl text-ink">{tool.title}</h2>
            <p className="mt-2 text-base leading-7 text-ink-soft">{tool.text}</p>
          </li>
        ))}
      </ul>
      <ol className="mt-8 space-y-3">
        {studySteps.map((item, index) => (
          <li key={item} className="flex gap-3 text-base leading-7 text-ink">
            <span className="font-semibold text-teal">{index + 1}.</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-base leading-7 text-ink">
        Pedirle a una IA que te resuma el módulo y leer solo ese resumen no
        cuenta como estudiar.
      </p>
    </>
  )
}

function RulesStep({ opensCourse }: { opensCourse: boolean }) {
  return (
    <>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        El examen lo respondes tú
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        Puedes usar cuaderno, lápiz, pluma o pizarrón para estudiar. En el
        examen la respuesta sale de eso. Usar una IA, buscar la respuesta o
        hacerlo con otra persona es trampa.
      </p>
      <ol className="mt-8 space-y-6">
        {rules.map((rule, index) => (
          <li key={rule.title} className="border-t border-line pt-5">
            <p className="text-sm font-semibold text-teal">0{index + 1}</p>
            <h2 className="mt-1 font-serif text-2xl text-ink">{rule.title}</h2>
            <p className="mt-2 text-base leading-7 text-ink-soft">{rule.text}</p>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 font-serif text-2xl text-ink">Si haces trampa</h2>
      <p className="mt-3 text-base leading-7 text-ink-soft">
        El intento queda sin valor. CALMECAC puede anular la certificación,
        cerrar la cuenta y cancelar la membresía aunque esté pagada. Pagar la
        membresía no autoriza a saltarse el examen. El detalle está en el{" "}
        <Link href="/aviso-legal#examenes" className="font-semibold text-teal hover:underline">
          aviso legal
        </Link>
        .
      </p>
      {opensCourse ? (
        <p className="mt-4 text-base leading-7 text-ink">
          Siguiente abre la primera sección del curso.
        </p>
      ) : (
        <p className="mt-4 text-base leading-7 text-ink">
          Este curso todavía no tiene secciones. Cuando se abra, este mismo
          paso te lleva a la primera.
        </p>
      )}
    </>
  )
}
