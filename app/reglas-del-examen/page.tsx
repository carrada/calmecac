import type { Metadata } from "next"
import Link from "next/link"

import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Reglas del examen",
  description:
    "El examen de CALMECAC muestra una pregunta, dura 45 segundos y se cierra si sales de la página tres veces. Hace falta el 70% para aprobar. No se permite resolverlo con inteligencia artificial.",
  path: "/reglas-del-examen",
})

const rules = [
  {
    title: "45 segundos por pregunta",
    text: "El reloj empieza con la pregunta y no se pausa. Si ya lo escribiste en el cuaderno, alcanza para leer y elegir. Si tienes que fotografiar la pregunta, esperar a que una IA la responda y luego leer esa respuesta, no alcanza. Cuando el tiempo llega a cero, esa pregunta queda en blanco y aparece la siguiente.",
  },
  {
    title: "Una pregunta en la pantalla",
    text: "No ves el examen completo. Cada pregunta sale sola. Así no puedes tomar una sola foto de todo el bloque: tendrías que repetir el proceso en cada una, y el reloj no espera.",
  },
  {
    title: "Salir de la página cuenta",
    text: "Cambiar de pestaña, abrir otra aplicación o dejar el examen en segundo plano cuenta como una salida. La pantalla se pone borrosa y aparece un aviso. A la tercera salida el examen se cierra solo. Ese intento no aprueba y no muestra las respuestas correctas.",
  },
  {
    title: "El orden cambia en cada intento",
    text: "Las preguntas no salen siempre en el mismo lugar, y las opciones tampoco. Si alguien te dice “la 5 es la B”, en tu pantalla esa pregunta puede ser otra y la B puede ser otra frase. Lo mismo pasa si lo intentas de nuevo.",
  },
]

export default function ExamRulesPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        Certificaciones
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        El examen comprueba lo que tú sabes
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        Puedes usar cuaderno, lápiz, pluma o pizarrón para estudiar. En el
        examen la respuesta tiene que salir de eso, no de otra pestaña. Hay
        cuatro reglas.
      </p>

      <ol className="mt-10 space-y-8">
        {rules.map((rule, index) => (
          <li key={rule.title} className="border-t border-line pt-6">
            <p className="text-sm font-semibold text-teal">0{index + 1}</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">{rule.title}</h2>
            <p className="mt-3 text-base leading-7 text-ink-soft">{rule.text}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-serif text-3xl text-ink">Si haces trampa</h2>
      <p className="mt-4 text-base leading-7 text-ink-soft">
        Usar una IA, buscar la respuesta o hacer el examen con otra persona
        deja el intento sin valor. CALMECAC puede anular la certificación,
        cerrar la cuenta y cancelar la membresía aunque esté pagada. Pagar la
        membresía no autoriza a saltarse el examen.
      </p>
      <p className="mt-4 text-base leading-7 text-ink">
        Las consecuencias están en el{" "}
        <Link href="/aviso-legal#examenes" className="font-semibold text-teal hover:underline">
          aviso legal
        </Link>
        . Para preparar el examen, sigue{" "}
        <Link href="/como-estudiar" className="font-semibold text-teal hover:underline">
          cómo estudiar
        </Link>
        .
      </p>
    </article>
  )
}