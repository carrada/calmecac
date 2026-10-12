"use client"

import { useEffect, useRef, useState } from "react"

import { CertificateForm } from "@/components/lms/certificate-form"
import {
  certificateAward,
  type CertificateModule,
} from "@/lib/lms/certificate"
import { gradeQuiz } from "@/lib/lms/grade"
import type { QuizQuestionPublic } from "@/lib/lms/types"
import { PASSING_RATIO } from "@/lib/lms/progress"

import { useCourseProgress } from "./progress-provider"

const SECONDS_PER_QUESTION = 45
const MAX_LEAVES = 3

export function Quiz({
  unitSlug,
  moduleSlug,
  quizIndex,
  questions,
  finalExam = null,
}: {
  unitSlug: string
  moduleSlug: string
  quizIndex: number
  questions: QuizQuestionPublic[]
  finalExam?: { modules: CertificateModule[] } | null
}) {
  const { courseSlug, progress, saveQuiz, clearQuiz } = useCourseProgress()
  const saved = progress.quizzes[`${unitSlug}/${moduleSlug}#${quizIndex}`]
  const [attempt, setAttempt] = useState(0)
  const percent = Math.round(PASSING_RATIO * 100)
  const award =
    finalExam && saved?.passed && !saved.closed
      ? certificateAward(progress, finalExam.modules)
      : null

  return (
    <section className="my-10 border border-line bg-paper-2 p-5 sm:p-6">
      <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
        {finalExam ? "Examen final" : "Examen de repaso"} · {percent}% para aprobar ·{" "}
        {SECONDS_PER_QUESTION} s por pregunta
      </p>
      {saved ? (
        <QuizReview
          questions={questions}
          saved={saved}
          award={award}
          courseSlug={courseSlug}
          onRetry={() => {
            clearQuiz(unitSlug, moduleSlug, quizIndex)
            setAttempt((value) => value + 1)
          }}
        />
      ) : (
        <ExamAttempt
          key={attempt}
          courseSlug={courseSlug}
          unitSlug={unitSlug}
          moduleSlug={moduleSlug}
          quizIndex={quizIndex}
          questions={questions}
          onSave={(quiz) => saveQuiz(unitSlug, moduleSlug, quizIndex, quiz)}
        />
      )}
    </section>
  )
}

function ExamAttempt({
  courseSlug,
  unitSlug,
  moduleSlug,
  quizIndex,
  questions,
  onSave,
}: {
  courseSlug: string
  unitSlug: string
  moduleSlug: string
  quizIndex: number
  questions: QuizQuestionPublic[]
  onSave: (quiz: {
    correct: number
    total: number
    passed: boolean
    closed?: boolean
    results: Array<{
      id: string
      chosen: number
      answer: number
      correct: boolean
      explanation: string
    }>
  }) => void
}) {
  const [session] = useState(() => createSession(questions))
  const [step, setStep] = useState(0)
  const [seconds, setSeconds] = useState(SECONDS_PER_QUESTION)
  const [choice, setChoice] = useState<number | null>(null)
  const [leaves, setLeaves] = useState(0)
  const [away, setAway] = useState(false)
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const answersRef = useRef<Record<string, number>>({})
  const leavesRef = useRef(0)
  const sentRef = useRef(false)
  const stepRef = useRef(0)
  const advancingRef = useRef(false)
  const question = questions[session.order[step]]
  const choiceOrder = question ? session.choices[question.id] ?? [] : []

  async function finish(closed: boolean) {
    if (sentRef.current) return
    sentRef.current = true
    setPending(true)
    setError("")
    const result = await gradeQuiz({
      courseSlug,
      unitSlug,
      moduleSlug,
      quizIndex,
      answers: answersRef.current,
      closed,
    })
    setPending(false)
    if (!result.ok) {
      sentRef.current = false
      setError(result.error)
      return
    }
    onSave({
      correct: result.correct,
      total: result.total,
      passed: result.passed,
      closed: result.closed,
      results: result.results,
    })
  }

  function recordBlank(questionId: string) {
    if (answersRef.current[questionId] == null) {
      answersRef.current = { ...answersRef.current, [questionId]: -1 }
    }
  }

  function goNext(closed = false) {
    if (advancingRef.current || sentRef.current) return
    advancingRef.current = true
    const current = questions[session.order[stepRef.current]]
    if (!current) return
    recordBlank(current.id)
    const next = stepRef.current + 1
    if (closed || next >= session.order.length) {
      void finish(closed)
      return
    }
    stepRef.current = next
    setChoice(null)
    setStep(next)
    setSeconds(SECONDS_PER_QUESTION)
    advancingRef.current = false
  }

  useEffect(() => {
    if (pending || sentRef.current) return
    const timer = window.setInterval(() => {
      setSeconds((current) => (current <= 1 ? 0 : current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [pending, step])

  useEffect(() => {
    if (seconds !== 0) return
    goNext(false)
    // goNext reads the latest question through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds])

  useEffect(() => {
    const onVisibility = () => {
      if (sentRef.current) return
      if (!document.hidden) {
        setAway(false)
        return
      }
      setAway(true)
      leavesRef.current += 1
      setLeaves(leavesRef.current)
      if (leavesRef.current >= MAX_LEAVES) goNext(true)
    }
    document.addEventListener("visibilitychange", onVisibility)
    return () => document.removeEventListener("visibilitychange", onVisibility)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!question) return null

  return (
    <form
      className="mt-5"
      onSubmit={(event) => {
        event.preventDefault()
        goNext(false)
      }}
    >
      <div className="flex items-center justify-between gap-4 text-sm">
        <p className="font-semibold text-ink">
          Pregunta {step + 1} de {session.order.length}
        </p>
        <p className={`font-semibold ${seconds <= 10 ? "text-scarlet" : "text-ink"}`}>
          {seconds} s
        </p>
      </div>
      {leaves > 0 ? (
        <p className="mt-4 border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink" role="alert">
          Saliste de esta página {leaves} de {MAX_LEAVES} veces. A la tercera el examen se cierra y no aprueba.
        </p>
      ) : null}
      <fieldset className="mt-5 space-y-3" disabled={pending || away}>
        <legend className="text-base font-semibold text-ink">{question.prompt}</legend>
        {choiceOrder.map((choiceIndex) => (
          <label
            key={`${question.id}-${choiceIndex}`}
            className="flex cursor-pointer gap-3 border border-line bg-paper px-3 py-3 text-sm leading-6 text-ink has-[:checked]:border-teal"
          >
            <input
              type="radio"
              name={question.id}
              className="mt-1 accent-teal"
              checked={choice === choiceIndex}
              onChange={() => {
                answersRef.current = {
                  ...answersRef.current,
                  [question.id]: choiceIndex,
                }
                setChoice(choiceIndex)
              }}
            />
            <span>{question.choices[choiceIndex]}</span>
          </label>
        ))}
      </fieldset>
      {error ? (
        <p className="mt-4 border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending || away}
        className="mt-6 inline-flex rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber disabled:cursor-not-allowed disabled:opacity-40"
      >
        {pending
          ? "Cerrando…"
          : step + 1 === session.order.length
            ? "Enviar examen"
            : "Siguiente pregunta"}
      </button>
      {away ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-6 backdrop-blur-md">
          <p className="max-w-sm bg-paper px-6 py-5 text-center text-base font-semibold text-ink">
            El examen sigue aquí. Volver a esta pestaña no detiene el reloj.
          </p>
        </div>
      ) : null}
    </form>
  )
}

function createSession(questions: QuizQuestionPublic[]) {
  return {
    order: shuffle(questions.map((_, index) => index)),
    choices: Object.fromEntries(
      questions.map((question) => [
        question.id,
        shuffle(question.choices.map((_, index) => index)),
      ]),
    ),
  }
}

function shuffle(values: number[]) {
  const copy = [...values]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap] ?? current
    copy[swap] = current
  }
  return copy
}

function QuizReview({
  questions,
  saved,
  award,
  courseSlug,
  onRetry,
}: {
  questions: QuizQuestionPublic[]
  saved: {
    correct: number
    total: number
    passed: boolean
    closed?: boolean
    results: Array<{
      id: string
      chosen: number
      answer: number
      correct: boolean
      explanation: string
    }>
  }
  award: ReturnType<typeof certificateAward> | null
  courseSlug: string
  onRetry: () => void
}) {
  if (saved.closed) {
    return (
      <div className="mt-5">
        <p className="font-serif text-2xl text-ink">Este intento se cerró</p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
          Saliste de la página tres veces. El examen no aprueba y no muestra las respuestas.
          La membresía no anula este cierre.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 text-sm font-semibold text-teal underline-offset-4 hover:underline"
        >
          Volver a intentar
        </button>
      </div>
    )
  }

  return (
    <div className="mt-5">
      <p className="font-serif text-2xl text-ink">
        {saved.correct} de {saved.total}{" "}
        <span className="text-base text-ink-soft">
          · {saved.passed ? "Aprobado" : "Aún no alcanza el mínimo"}
        </span>
      </p>
      {award?.ready ? (
        <div className="mt-6 border border-teal bg-paper px-4 py-4">
          <p className="font-serif text-2xl text-ink">Tu certificado está listo</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Terminaste el curso y aprobaste el examen final.
          </p>
          <CertificateForm courseSlug={courseSlug} />
        </div>
      ) : null}
      {award && !award.ready && award.reason === "exam" ? (
        <p className="mt-6 border-l-2 border-amber pl-3 text-sm leading-6 text-ink">
          Aprueba todas las partes del examen final para generar el certificado.
        </p>
      ) : null}
      {award && !award.ready && award.reason === "modules" ? (
        <p className="mt-6 border-l-2 border-amber pl-3 text-sm leading-6 text-ink">
          {award.remaining === 1
            ? "El examen final está aprobado. Termina el módulo que falta para generar el certificado."
            : `El examen final está aprobado. Termina los ${award.remaining} módulos que faltan para generar el certificado.`}
        </p>
      ) : null}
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
                      {isChosen && result?.chosen === -1 ? "" : ""}
                    </li>
                  )
                })}
              </ul>
              {result?.chosen === -1 ? (
                <p className="mt-3 text-sm text-ink-soft">Se acabó el tiempo. Quedó en blanco.</p>
              ) : null}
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
