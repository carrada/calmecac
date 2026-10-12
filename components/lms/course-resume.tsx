"use client"

import { isModuleComplete } from "@/lib/lms/progress"

import { useStoredProgress } from "./progress-provider"

export function CourseResume({
  courseSlug,
  modules,
}: {
  courseSlug: string
  modules: Array<{ unitSlug: string; moduleSlug: string; quizCount: number }>
}) {
  const progress = useStoredProgress(courseSlug)
  const done = modules.filter((module) =>
    isModuleComplete(progress, module.unitSlug, module.moduleSlug, module.quizCount),
  ).length
  const started =
    done > 0 ||
    Object.keys(progress.reading).length > 0 ||
    Object.keys(progress.quizzes).length > 0

  if (!started) return null
  return (
    <p className="mt-4 text-sm font-semibold text-teal">
      {done} de {modules.length} módulos completos
    </p>
  )
}
