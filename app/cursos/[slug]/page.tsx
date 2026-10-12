import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Reading } from "@/components/lms/reading"
import { Syllabus } from "@/components/lms/syllabus"
import { catalogCourses } from "@/lib/lms/catalog"
import { getCourse } from "@/lib/lms/courses"
import { flattenModules, toSyllabus } from "@/lib/lms/types"

export const instant = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (course) return { title: course.title, description: course.summary }
  const listed = catalogCourses.find((item) => item.slug === slug)
  if (listed) return { title: listed.title, description: listed.focus }
  return { title: "Curso" }
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) {
    const listed = catalogCourses.find((item) => item.slug === slug)
    if (!listed) notFound()
    return (
      <article className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-sm text-ink-soft">
          <Link href="/cursos" className="hover:text-ink">
            Cursos
          </Link>
        </p>
        <p className="mt-6 w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.16em] text-ink uppercase">
          Certificación gratuita
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
          {listed.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">{listed.focus}</p>
        <p className="mt-4 text-sm font-semibold text-ink">
          Duración: {listed.duration}
        </p>
        <ol className="mt-8 space-y-3 text-base leading-7 text-ink">
          {listed.units.map((unit, index) => (
            <li key={unit} className="flex gap-3">
              <span className="font-semibold text-teal">{index + 1}.</span>
              <span>{unit}</span>
            </li>
          ))}
        </ol>
      </article>
    )
  }

  const first = flattenModules(course)[0]
  const moduleCount = course.units.reduce(
    (total, unit) => total + unit.modules.length,
    0,
  )

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-16">
      <div className="min-w-0">
        <p className="text-sm text-ink-soft">
          <Link href="/cursos" className="hover:text-ink">
            Cursos
          </Link>
        </p>
        <p className="mt-6 w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.16em] text-ink uppercase">
          {course.format} · {course.level}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
          {course.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">{course.summary}</p>
        <p className="mt-4 text-sm text-ink">
          {course.units.length} unidades · {moduleCount} módulos
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-soft">
          Entra para que el avance quede en tu cuenta. Cada examen muestra una
          pregunta, dura 45 segundos y se cierra si sales de la página tres
          veces.{" "}
          <Link href="/reglas-del-examen" className="font-semibold text-teal hover:underline">
            Reglas del examen
          </Link>
          .
        </p>
        {first ? (
          <Link
            href={`/cursos/${course.slug}/${first.unit.slug}/${first.module.slug}/${first.module.sections[0]?.slug ?? "lectura"}`}
            className="mt-8 inline-flex rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber"
          >
            Empezar por {first.module.title}
          </Link>
        ) : (
          <p className="mt-8 text-ink-soft">Este curso todavía no tiene módulos.</p>
        )}
        {course.description ? (
          <div className="mt-12 max-w-2xl">
            <Reading source={course.description} />
          </div>
        ) : null}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Syllabus syllabus={toSyllabus(course)} />
      </aside>
    </div>
  )
}
