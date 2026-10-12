import { cookies } from "next/headers"
import Link from "next/link"

import { createClient } from "@/utils/supabase/server"

import { CourseStartFlow } from "./course-start-flow"

const actionClass =
  "inline-flex w-full items-center justify-center rounded-full px-8 py-4 text-lg font-semibold sm:w-auto"

export async function CourseStartGate({
  slug,
  title,
  firstHref,
}: {
  slug: string
  title: string
  firstHref: string | null
}) {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()
  const next = `/cursos/${slug}/iniciar`

  if (!data.user) {
    return (
      <article className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
          {title}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
          Entra con tu cuenta de CALMECAC
        </h1>
        <p className="mt-6 text-lg leading-8 text-ink-soft">
          Para iniciar este curso necesitas una cuenta. Si ya la tienes, entra.
          Si no, regístrate. Después te explicamos cómo estudiar y las reglas
          del examen.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href={`/registro?next=${encodeURIComponent(next)}`}
            className={`${actionClass} bg-scarlet text-ink hover:bg-amber`}
          >
            Crear cuenta
          </Link>
          <Link
            href={`/ingresar?next=${encodeURIComponent(next)}`}
            className={`${actionClass} border border-teal text-ink hover:bg-teal hover:text-paper`}
          >
            Entrar
          </Link>
        </div>
      </article>
    )
  }

  return (
    <CourseStartFlow
      title={title}
      firstHref={firstHref}
      courseHref={`/cursos/${slug}`}
    />
  )
}
