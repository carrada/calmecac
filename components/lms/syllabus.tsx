"use client"

import Link from "next/link"

import { moduleStatus } from "@/lib/lms/progress"
import type { SyllabusData } from "@/lib/lms/types"

import { useCourseProgress } from "./progress-provider"

export function Syllabus({
  syllabus,
  active,
}: {
  syllabus: SyllabusData
  active?: { unit: string; module: string; section?: string }
}) {
  const { progress } = useCourseProgress()
  const completed = syllabus.units.reduce((total, unit) => {
    return (
      total +
      unit.modules.filter(
        (module) =>
          moduleStatus(progress, unit.slug, module.slug, module.quizCount) ===
          "complete",
      ).length
    )
  }, 0)
  const moduleTotal = syllabus.units.reduce(
    (total, unit) => total + unit.modules.length,
    0,
  )

  return (
    <nav aria-label="Temario">
      <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
        Temario
      </p>
      <p className="mt-2 text-sm text-ink-soft">
        {completed} de {moduleTotal} módulos completos
      </p>
      <ol className="mt-5 space-y-6">
        {syllabus.units.map((unit, unitIndex) => (
          <li key={unit.slug}>
            <p className="text-sm font-semibold text-ink">
              Unidad {unitIndex + 1}. {unit.title}
            </p>
            {unit.summary ? (
              <p className="mt-1 text-sm leading-6 text-ink-soft">{unit.summary}</p>
            ) : null}
            <ol className="mt-3 space-y-2">
              {unit.modules.map((module) => {
                const status = moduleStatus(
                  progress,
                  unit.slug,
                  module.slug,
                  module.quizCount,
                )
                const first = module.sections[0]
                const href = `/cursos/${syllabus.courseSlug}/${unit.slug}/${module.slug}/${first?.slug ?? "lectura"}`
                const current =
                  active?.unit === unit.slug && active.module === module.slug
                return (
                  <li key={module.slug}>
                    <div
                      className={`border px-3 py-3 ${
                        current ? "border-teal bg-paper" : "border-line bg-paper/70"
                      }`}
                    >
                      <Link href={href} className="block hover:text-teal">
                        <span className="flex items-start justify-between gap-3">
                          <span className="text-sm font-semibold text-ink">{module.title}</span>
                          <StatusDot status={status} />
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-ink-soft">
                          {module.durationMinutes} min
                          {module.quizCount > 0
                            ? ` · Examen de ${module.questionCount}`
                            : ""}
                          {` · ${statusLabel(status, module.quizCount)}`}
                        </span>
                      </Link>
                      {module.sections.length > 0 ? (
                        <ol className="mt-3 space-y-1 border-t border-line pt-2">
                          {module.sections.map((section) => {
                            const sectionCurrent =
                              current && active?.section === section.slug
                            return (
                              <li key={section.slug}>
                                <Link
                                  href={`/cursos/${syllabus.courseSlug}/${unit.slug}/${module.slug}/${section.slug}`}
                                  aria-current={sectionCurrent ? "page" : undefined}
                                  className={`block py-1 text-xs leading-5 ${
                                    sectionCurrent
                                      ? "font-semibold text-teal"
                                      : "text-ink-soft hover:text-ink"
                                  }`}
                                >
                                  {section.title}
                                </Link>
                              </li>
                            )
                          })}
                        </ol>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ol>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function statusLabel(
  status: "new" | "started" | "complete",
  quizCount: number,
) {
  if (status === "complete") return "Completado"
  if (status === "started") {
    return quizCount > 0 ? "En progreso" : "Lectura lista"
  }
  return "Sin empezar"
}

function StatusDot({ status }: { status: "new" | "started" | "complete" }) {
  const color =
    status === "complete" ? "bg-teal" : status === "started" ? "bg-amber" : "bg-line"
  const label =
    status === "complete" ? "Completado" : status === "started" ? "En progreso" : "Sin empezar"
  return <span className={`mt-1 size-2.5 shrink-0 ${color}`} title={label} aria-label={label} />
}
