import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { CourseStartGate } from "@/components/lms/course-start-gate"
import { catalogCourses } from "@/lib/lms/catalog"
import { getCourse } from "@/lib/lms/courses"
import { pageMetadata } from "@/lib/seo/site"
import { flattenModules } from "@/lib/lms/types"

export const instant = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  const listed = catalogCourses.find((item) => item.slug === slug)
  const title = course?.title ?? listed?.title
  if (!title) return { title: "Iniciar curso", robots: { index: false, follow: false } }
  return pageMetadata({
    title: `Iniciar ${title}`,
    description: `Antes de abrir ${title} revisas cómo estudiar y las reglas del examen.`,
    path: `/cursos/${slug}/iniciar`,
    index: false,
  })
}

export default async function StartCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourse(slug)
  const listed = catalogCourses.find((item) => item.slug === slug)
  if (!course && !listed) notFound()

  const title = course?.title ?? listed?.title ?? "Curso"
  const first = course ? flattenModules(course)[0] : null
  const firstHref = first
    ? `/cursos/${course?.slug}/${first.unit.slug}/${first.module.slug}/${first.module.sections[0]?.slug ?? "lectura"}`
    : null

  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-3xl px-5 py-14 text-ink-soft">Cargando…</p>
      }
    >
      <CourseStartGate slug={slug} title={title} firstHref={firstHref} />
    </Suspense>
  )
}
