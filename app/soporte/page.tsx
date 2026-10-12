import type { Metadata } from "next"

import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Soporte",
  description:
    "Dudas o ayuda con tu membresía de CALMECAC: escribe a calmecacoficial@gmail.com de lunes a domingo, de 7:00 a. m. a 11:00 p. m.",
  path: "/soporte",
})

export default function SupportPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        Membresía
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Soporte
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink-soft">
        Si tienes una duda o necesitas ayuda con tu membresía, envía un correo
        a{" "}
        <a
          href="mailto:calmecacoficial@gmail.com"
          className="font-semibold text-teal hover:underline"
        >
          calmecacoficial@gmail.com
        </a>
        .
      </p>
      <p className="mt-4 text-lg leading-8 text-ink">
        Respondemos de lunes a domingo, de 7:00 a. m. a 11:00 p. m.
      </p>
    </article>
  )
}
