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
    const chosen = input.answers[question.id] ?? 0
    return {
      id: question.id,
      chosen,
      answer: question.answer,
      correct: chosen === question.answer,
      explanation: question.explanation,
    }
  })
  const correct = results.filter((result) => result.correct).length
  const total = results.length

  return {
    ok: true,
    correct,
    total,
    passed: isPassing(correct, total),
    results,
  }
}
