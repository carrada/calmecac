import type { Metadata } from "next"
import Link from "next/link"

import { catalogCourses } from "@/lib/lms/catalog"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Cursos Gratuitos",
  description:
    "Cursos gratuitos de CALMECAC en finanzas y negocios. Hoy hay tres abiertos, y próximamente se suman más. Cada curso incluye unidades y un examen al cierre.",
  path: "/cursos",
})

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
        Catálogo
      </p>
      <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Cursos Gratuitos
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink-soft">
        Estos ya están abiertos, y próximamente se suman más. Cada curso
        incluye sus unidades y un examen al cierre.
      </p>

      <ul className="mt-12 grid gap-6">
        {catalogCourses.map((course) => (
          <li key={course.slug} id={course.slug} className="scroll-mt-28">
            <article className="border border-line p-6 sm:p-8">
              <p className="w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.16em] text-ink uppercase">
                Curso gratuito
              </p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-ink">
                <Link href={`/cursos/${course.slug}`} className="hover:text-teal">
                  {course.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
                {course.focus}
              </p>
              <p className="mt-4 text-sm font-semibold text-ink">
                Duración: {course.duration}
              </p>
              <ol className="mt-5 space-y-2 text-sm leading-6 text-ink">
                {course.units.map((unit, unitIndex) => (
                  <li key={unit} className="flex gap-3">
                    <span className="font-semibold text-teal">
                      {unitIndex + 1}.
                    </span>
                    <span>{unit}</span>
                  </li>
                ))}
              </ol>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
