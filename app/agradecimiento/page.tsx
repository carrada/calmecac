import type { Metadata } from "next"
import Link from "next/link"

import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Agradecimiento",
  description: "Agradecimiento a las personas que protegen el servicio de CALMECAC.",
  path: "/agradecimiento",
  index: false,
})

export default function ThanksPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        CALMECAC
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Agradecimiento
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        Este servicio sigue abierto porque hay personas que lo protegen.
      </p>
      <p className="mt-4 text-lg leading-8 text-ink">
        Gracias a quienes cuidan CALMECAC: el tiempo, el criterio y el respaldo
        que permiten que las certificaciones sigan al alcance de quien estudia.
      </p>
      <p className="mt-4 text-lg leading-8 text-ink-soft">
        Los nombres de esas personas se publican en esta página cuando CALMECAC
        los confirma.
      </p>
      <p className="mt-8">
        <Link href="/cursos" className="text-sm font-semibold text-teal hover:underline">
          Volver a los cursos
        </Link>
      </p>
    </article>
  )
}
