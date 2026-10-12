import { isModuleComplete, quizKey, type ProgressState } from "./progress"
import { quizCount, type Course } from "./types"

export type CertificateModule = {
  unitSlug: string
  moduleSlug: string
  quizCount: number
  final: boolean
}

export function certificateModules(course: Course): CertificateModule[] {
  return course.units.flatMap((unit) =>
    unit.modules.map((module) => ({
      unitSlug: unit.slug,
      moduleSlug: module.slug,
      quizCount: quizCount(module),
      final: isFinalExamModule(module.slug, module.title),
    })),
  )
}

export function isFinalExamModule(moduleSlug: string, title: string) {
  return (
    moduleSlug.endsWith("examen-final") ||
    title.trim().toLocaleLowerCase("es-MX") === "examen final"
  )
}

export function certificateName(value: string) {
  const name = value.trim().replace(/\s+/g, " ")
  if (name.length < 3 || name.length > 80) return null
  if (!/^[\p{L}][\p{L}\s.'’-]*[\p{L}.]$/u.test(name)) return null
  return name
}

/** Calificación de 0 a 10, con un decimal, a partir del examen final. */
export function gradeLabel(correct: number, total: number) {
  if (total <= 0) return "10.0"
  return ((correct / total) * 10).toFixed(1)
}

export function certificateAward(progress: ProgressState, modules: CertificateModule[]) {
  const finalExam = modules.filter((module) => module.final).at(-1)
  if (!finalExam) {
    return { ready: false as const, reason: "none" as const, remaining: 0 }
  }

  let correct = 0
  let total = 0
  const quizTotal = Math.max(finalExam.quizCount, 1)
  for (let index = 0; index < quizTotal; index += 1) {
    const quiz = progress.quizzes[quizKey(finalExam.unitSlug, finalExam.moduleSlug, index)]
    if (!quiz?.passed) {
      return { ready: false as const, reason: "exam" as const, remaining: 0 }
    }
    correct += quiz.correct
    total += quiz.total
  }

  const remaining = modules.filter(
    (module) =>
      !module.final &&
      !isModuleComplete(progress, module.unitSlug, module.moduleSlug, module.quizCount),
  ).length

  if (remaining > 0) {
    return { ready: false as const, reason: "modules" as const, remaining, correct, total }
  }

  return { ready: true as const, correct, total }
}
