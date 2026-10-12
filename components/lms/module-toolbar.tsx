"use client"

import Link from "next/link"

import { moduleKey, moduleStatus } from "@/lib/lms/progress"

import { useCourseProgress } from "./progress-provider"

export function ModuleToolbar({
  unitSlug,
  moduleSlug,
  quizCount,
  showReading = false,
  previous,
  next,
}: {
  unitSlug: string
  moduleSlug: string
  quizCount: number
  showReading?: boolean
  previous: { href: string; title: string } | null
  next: { href: string; title: string } | null
}) {
  const { progress, setReading } = useCourseProgress()
  const readingDone = Boolean(progress.reading[moduleKey(unitSlug, moduleSlug)])
  const status = moduleStatus(progress, unitSlug, moduleSlug, quizCount)

  return (
    <div className="mt-12 border-t border-line pt-6">
      <p className="text-sm text-ink-soft">
        {status === "complete"
          ? "Módulo completado. La lectura y el examen ya cuentan."
          : "La lectura y el examen cuentan por separado. El módulo cierra cuando la lectura está marcada y, si hay examen, está aprobado."}
      </p>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {showReading ? (
          <button
            type="button"
            onClick={() => setReading(unitSlug, moduleSlug, !readingDone)}
            className="inline-flex rounded-full border border-teal px-5 py-3 text-sm font-semibold text-ink hover:bg-teal hover:text-paper"
          >
            {readingDone ? "Lectura marcada · Deshacer" : "Terminé la lectura"}
          </button>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          {previous ? (
            <Link href={previous.href} className="text-ink-soft hover:text-ink">
              ← {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={next.href} className="text-teal hover:text-teal-deep">
              {next.title} →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  )
}
