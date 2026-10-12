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
        {completed} de {moduleTotal} módulos
      </p>
      <ol className="mt-5 space-y-5">
        {syllabus.units.map((unit, unitIndex) => (
          <li key={unit.slug}>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
              Unidad {unitIndex + 1}
            </p>
            <p className="mt-1 text-sm font-semibold leading-5 text-ink">{unit.title}</p>
            <ol className="mt-2">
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
                  <li key={module.slug} className="border-t border-line">
                    <Link
                      href={href}
                      className={`flex items-start gap-2 py-2 text-sm leading-5 hover:text-teal ${
                        current ? "font-semibold text-teal" : "text-ink"
                      }`}
                    >
                      <StatusDot status={status} />
                      <span>{module.title}</span>
                    </Link>
                    {current && module.sections.length > 1 ? (
                      <ol className="mb-2 ml-4 border-l border-line pl-3">
                        {module.sections.map((section) => {
                          const sectionCurrent = active?.section === section.slug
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

function StatusDot({ status }: { status: "new" | "started" | "complete" }) {
  const color =
    status === "complete" ? "bg-teal" : status === "started" ? "bg-amber" : "bg-line"
  const label =
    status === "complete" ? "Completado" : status === "started" ? "En progreso" : "Sin empezar"
  return <span className={`mt-1.5 size-2 shrink-0 ${color}`} title={label} aria-label={label} />
}
