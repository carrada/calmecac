import type { Metadata } from "next"
import Link from "next/link"

import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Cómo estudiar",
  description:
    "Cómo estudiar una certificación de CALMECAC: una página del cuaderno por unidad, lápiz o pluma, o un pizarrón. Escribir a mano es el estudio.",
  path: "/como-estudiar",
})

const tools = [
  {
    title: "Cuaderno",
    text: "Una página por unidad. Arriba el nombre de la unidad. Abajo, con tus palabras, qué decisión te permite tomar.",
  },
  {
    title: "Lápiz o pluma",
    text: "El lápiz sirve mientras todavía corriges. La pluma sirve cuando ya puedes decirlo sin mirar la pantalla. Escribir a mano es el estudio: no es copiar el párrafo.",
  },
  {
    title: "Pizarrón",
    text: "Úsalo cuando la idea sea un esquema: un flujo, una comparación, una fórmula. Si no cabe de un vistazo, todavía no la entendiste.",
  },
]

const steps = [
  "Lee un bloque corto. Solo ese.",
  "Tapa la pantalla o cierra la laptop.",
  "Escribe o dibuja qué harías con esa idea, sin mirar.",
  "Destapa y corrige únicamente lo que no cuadró.",
  "Al cerrar la unidad, explícala en voz alta desde el cuaderno o el pizarrón.",
]

export default function HowToStudyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        Certificaciones
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Estudia con cuaderno, pluma o pizarrón
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        La certificación se queda si la puedes reconstruir sin la pantalla. Leer
        y subrayar no alcanza: en el examen hay una pregunta, 45 segundos y no
        puedes ir a buscarla a otra pestaña.
      </p>

      <h2 className="mt-12 font-serif text-3xl text-ink">Con qué estudiar</h2>
      <ul className="mt-6 space-y-6">
        {tools.map((tool) => (
          <li key={tool.title} className="border-t border-line pt-5">
            <h3 className="font-serif text-2xl text-ink">{tool.title}</h3>
            <p className="mt-2 text-base leading-7 text-ink-soft">{tool.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-serif text-3xl text-ink">El ciclo, cada bloque</h2>
      <ol className="mt-6 space-y-3">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3 text-base leading-7 text-ink">
            <span className="font-semibold text-teal">{index + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-serif text-3xl text-ink">Qué no cuenta como estudiar</h2>
      <ul className="mt-6 space-y-3 text-base leading-7 text-ink-soft">
        <li>Subrayar y seguir de largo.</li>
        <li>Pedirle a una IA que te resuma el módulo y leer solo ese resumen.</li>
        <li>Dejar el cuaderno cerrado hasta el día del examen.</li>
      </ul>

      <p className="mt-10 text-base leading-7 text-ink">
        Cuando puedas explicar la unidad sin mirar, ya puedes presentar. Las
        reglas del examen están en{" "}
        <Link href="/reglas-del-examen" className="font-semibold text-teal hover:underline">
          Reglas del examen
        </Link>
        .
      </p>
    </article>
  )
}
