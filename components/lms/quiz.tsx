"use client"

import { useState } from "react"

import { gradeQuiz } from "@/lib/lms/grade"
import type { QuizQuestionPublic } from "@/lib/lms/types"
import { PASSING_RATIO } from "@/lib/lms/progress"

import { useCourseProgress } from "./progress-provider"

export function Quiz({
  unitSlug,
  moduleSlug,
  quizIndex,
  questions,
}: {
  unitSlug: string
  moduleSlug: string
  quizIndex: number
  questions: QuizQuestionPublic[]
}) {
  const { courseSlug, progress, saveQuiz, clearQuiz } = useCourseProgress()
  const saved = progress.quizzes[`${unitSlug}/${moduleSlug}#${quizIndex}`]
  const [selected, setSelected] = useState<Record<string, number>>({})
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  const answered = questions.every((question) => selected[question.id] != null)
  const percent = Math.round(PASSING_RATIO * 100)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setPending(true)
    const result = await gradeQuiz({
      courseSlug,
      unitSlug,
      moduleSlug,
      quizIndex,
      answers: selected,
    })
    setPending(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    saveQuiz(unitSlug, moduleSlug, quizIndex, {
      correct: result.correct,
      total: result.total,
      passed: result.passed,
      results: result.results,
    })
  }

  return (
    <section className="my-10 border border-line bg-paper-2 p-5 sm:p-6">
      <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
        Examen de repaso · {percent}% para aprobar
      </p>
      {saved ? (
        <QuizReview
          questions={questions}
          saved={saved}
          onRetry={() => {
            clearQuiz(unitSlug, moduleSlug, quizIndex)
            setSelected({})
            setError("")
          }}
        />
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-6">
          {questions.map((question, questionIndex) => (
            <fieldset key={question.id} className="space-y-3">
              <legend className="text-base font-semibold text-ink">
                {questionIndex + 1}. {question.prompt}
              </legend>
              {question.choices.map((choice, choiceIndex) => (
                <label
                  key={`${question.id}-${choiceIndex}`}
                  className="flex cursor-pointer gap-3 border border-line bg-paper px-3 py-3 text-sm leading-6 text-ink has-[:checked]:border-teal"
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={choiceIndex}
                    className="mt-1 accent-teal"
                    checked={selected[question.id] === choiceIndex}
                    onChange={() =>
                      setSelected((current) => ({
                        ...current,
                        [question.id]: choiceIndex,
                      }))
                    }
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </fieldset>
          ))}
          {error ? (
            <p className="border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={!answered || pending}
            className="inline-flex rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pending ? "Revisando…" : "Enviar examen"}
          </button>
        </form>
      )}
    </section>
  )
}

function QuizReview({
  questions,
  saved,
  onRetry,
}: {
  questions: QuizQuestionPublic[]
  saved: {
    correct: number
    total: number
    passed: boolean
    results: Array<{
      id: string
      chosen: number
      answer: number
      correct: boolean
      explanation: string
    }>
  }
  onRetry: () => void
}) {
  return (
    <div className="mt-5">
      <p className="font-serif text-2xl text-ink">
        {saved.correct} de {saved.total}{" "}
        <span className="text-base text-ink-soft">
          · {saved.passed ? "Aprobado" : "Aún no alcanza el mínimo"}
        </span>
      </p>
      <ol className="mt-6 space-y-6">
        {questions.map((question, questionIndex) => {
          const result = saved.results.find((item) => item.id === question.id)
          return (
            <li key={question.id}>
              <p className="font-semibold text-ink">
                {questionIndex + 1}. {question.prompt}
              </p>
              <ul className="mt-3 space-y-2">
                {question.choices.map((choice, choiceIndex) => {
                  const isAnswer = result?.answer === choiceIndex
                  const isChosen = result?.chosen === choiceIndex
                  const tone = isAnswer
                    ? "border-teal bg-paper"
                    : isChosen
                      ? "border-scarlet bg-paper"
                      : "border-line bg-paper/60"
                  return (
                    <li key={`${question.id}-${choiceIndex}`} className={`border px-3 py-2 text-sm ${tone}`}>
                      {choice}
                      {isAnswer ? " · Correcta" : ""}
                      {isChosen && !isAnswer ? " · Tu respuesta" : ""}
                    </li>
                  )
                })}
              </ul>
              {result?.explanation ? (
                <p className="mt-3 text-sm leading-6 text-ink-soft">{result.explanation}</p>
              ) : null}
            </li>
          )
        })}
      </ol>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 text-sm font-semibold text-teal underline-offset-4 hover:underline"
      >
        Reintentar examen
      </button>
    </div>
  )
}
