import type { Metadata } from "next"
import Link from "next/link"

import { CourseResume } from "@/components/lms/course-resume"
import { listCourses } from "@/lib/lms/courses"
import { questionCount, quizCount } from "@/lib/lms/types"

export const metadata: Metadata = {
  title: "Certificaciones",
  description:
    "Certificaciones prácticas de bajo costo para el área económico-administrativa.",
}

export default function CoursesPage() {
  const courses = listCourses()

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">
        Certificaciones
      </p>
      <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Habilidades que el título no cubre
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink-soft">
        Cada curso está armado en unidades y módulos. Lees, respondes el examen
        de repaso y sigues. Con la sesión iniciada, el avance de cada
        certificación queda en tu cuenta. Sin sesión, queda en este navegador.
      </p>

      {courses.length === 0 ? (
        <p className="mt-12 border border-dashed border-line p-8 text-ink-soft">
          Aún no hay certificaciones publicadas. Los cursos se agregan como
          carpetas Markdown en content/courses.
        </p>
      ) : (
        <ul className="mt-12 grid gap-6">
          {courses.map((course) => {
            const modules = course.units.flatMap((unit) =>
              unit.modules.map((module) => ({
                unitSlug: unit.slug,
                moduleSlug: module.slug,
                quizCount: quizCount(module),
              })),
            )
            const questions = course.units.reduce(
              (total, unit) =>
                total +
                unit.modules.reduce(
                  (sum, module) => sum + questionCount(module),
                  0,
                ),
              0,
            )
            return (
              <li key={course.slug}>
                <article className="border border-line p-6 sm:p-8">
                  <p className="w-fit bg-scarlet px-2 py-1 text-xs font-semibold tracking-[0.16em] text-ink uppercase">
                    {course.format} · {course.level}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-ink">
                    <Link href={`/cursos/${course.slug}`} className="hover:text-teal">
                      {course.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
                    {course.summary}
                  </p>
                  <p className="mt-4 text-sm text-ink">
                    {course.units.length} unidades · {modules.length} módulos ·{" "}
                    {questions} preguntas de repaso
                  </p>
                  <CourseResume courseSlug={course.slug} modules={modules} />
                  <Link
                    href={`/cursos/${course.slug}`}
                    className="mt-6 inline-flex text-sm font-semibold text-teal hover:text-teal-deep"
                  >
                    Abrir certificación →
                  </Link>
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
