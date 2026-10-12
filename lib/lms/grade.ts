"use server"

import { getModuleContent } from "./courses"
import { isPassing, type SavedQuiz } from "./progress"

export type GradeResponse =
  | ({ ok: true } & SavedQuiz)
  | { ok: false; error: string }

export async function gradeQuiz(input: {
  courseSlug: string
  unitSlug: string
  moduleSlug: string
  quizIndex: number
  answers: Record<string, number>
  /** Salir de la página cerró el intento. No aprueba y no revela la clave. */
  closed?: boolean
}): Promise<GradeResponse> {
  const found = getModuleContent(
    input.courseSlug,
    input.unitSlug,
    input.moduleSlug,
  )
  if (!found) return { ok: false, error: "No encontramos ese módulo." }

  const quiz = found.module.blocks.find(
    (block) => block.type === "quiz" && block.quizIndex === input.quizIndex,
  )
  if (!quiz || quiz.type !== "quiz") {
    return { ok: false, error: "Este módulo no tiene ese examen." }
  }

  for (const question of quiz.questions) {
    const chosen = input.answers[question.id]
    const blank = chosen === -1 || (input.closed && chosen == null)
    if (blank) continue
    if (
      typeof chosen !== "number" ||
      !Number.isInteger(chosen) ||
      chosen < 0 ||
      chosen >= question.choices.length
    ) {
      return {
        ok: false,
        error: "Responde todas las preguntas antes de enviar.",
      }
    }
  }

  const results = quiz.questions.map((question) => {
    const raw = input.answers[question.id]
    const chosen = raw === -1 || raw == null ? -1 : raw
    const correct = chosen === question.answer
    return {
      id: question.id,
      chosen,
      answer: input.closed ? -1 : question.answer,
      correct,
      explanation: input.closed ? "" : question.explanation,
    }
  })
  const correct = results.filter((result) => result.correct).length
  const total = results.length

  return {
    ok: true,
    correct,
    total,
    passed: input.closed ? false : isPassing(correct, total),
    closed: Boolean(input.closed),
    results,
  }
}
