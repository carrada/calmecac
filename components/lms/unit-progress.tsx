"use client"

import { useEffect, useState } from "react"

import { moduleStatus } from "@/lib/lms/progress"
import type { SyllabusData } from "@/lib/lms/types"

import { useCourseProgress } from "./progress-provider"

export function UnitProgress({
  syllabus,
  active,
}: {
  syllabus: SyllabusData
  active: { unit: string; module: string; section?: string }
}) {
  const { progress } = useCourseProgress()
  const [headerHeight, setHeaderHeight] = useState(65)
  useEffect(() => {
    const header = document.querySelector("header")
    if (!header) return
    const apply = () => setHeaderHeight(header.getBoundingClientRect().height)
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])
  const unitIndex = syllabus.units.findIndex((unit) => unit.slug === active.unit)
  const unit = syllabus.units[unitIndex]
  if (!unit || unit.modules.length === 0) return null

  const fills = unit.modules.map((module) => {
    const status = moduleStatus(progress, unit.slug, module.slug, module.quizCount)
    if (status === "complete") return 1
    if (module.slug !== active.module) return status === "started" ? 0.35 : 0

    const sectionIndex = Math.max(
      0,
      module.sections.findIndex((section) => section.slug === active.section),
    )
    const throughSection =
      module.sections.length > 0 ? (sectionIndex + 1) / module.sections.length : 0
    return Math.max(status === "started" ? 0.35 : 0, throughSection)
  })
  const completed = fills.filter((fill) => fill >= 1).length
  const moduleIndex = unit.modules.findIndex((module) => module.slug === active.module)
  const valueNow = Math.round(
    (fills.reduce((total, fill) => total + fill, 0) / fills.length) * 100,
  )

  return (
    <div
      className="sticky z-30 border-b border-line bg-paper/95 backdrop-blur-sm"
      style={{ top: headerHeight }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-ink">
            <span className="font-semibold">Unidad {unitIndex + 1}</span>
            <span className="text-ink-soft"> · {unit.title}</span>
          </p>
          <p className="shrink-0 text-xs font-semibold text-teal">
            {completed === unit.modules.length
              ? "Unidad completa"
              : `Módulo ${moduleIndex + 1} de ${unit.modules.length}`}
          </p>
        </div>
        <div
          className="flex gap-1"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={valueNow}
          aria-label={`Progreso de la unidad ${unitIndex + 1}, ${unit.title}. ${completed} de ${unit.modules.length} módulos.`}
        >
          {unit.modules.map((module, index) => {
            const fill = fills[index] ?? 0
            return (
              <div
                key={module.slug}
                className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-line"
              >
                <div
                  className={`h-full rounded-full ${fill >= 1 ? "bg-teal" : "bg-amber"}`}
                  style={{ width: `${Math.round(fill * 100)}%` }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
