import "server-only"

import { cookies } from "next/headers"

import { listCourses } from "@/lib/lms/courses"
import {
  emptyProgress,
  isPassing,
  mergeProgress,
  type ProgressState,
  type SavedQuiz,
} from "@/lib/lms/progress"
import { createClient } from "@/utils/supabase/server"

const readingKey = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/
const quizKeyPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*#\d{1,2}$/

function knownCourse(courseSlug: string) {
  return listCourses().some((course) => course.slug === courseSlug)
}

function asRecord(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function sanitizeQuiz(value: unknown): SavedQuiz | null {
  const quiz = asRecord(value)
  if (!quiz) return null
  const correct = Number(quiz.correct)
  const total = Number(quiz.total)
  if (!Number.isInteger(correct) || !Number.isInteger(total)) return null
  if (correct < 0 || total < 0 || total > 40 || correct > total) return null
  const results = Array.isArray(quiz.results) ? quiz.results.slice(0, 40) : []
  const cleanResults = []
  for (const item of results) {
    const row = asRecord(item)
    if (!row) continue
    const id = typeof row.id === "string" ? row.id.slice(0, 80) : ""
    const chosen = Number(row.chosen)
    const answer = Number(row.answer)
    if (!id || !Number.isInteger(chosen) || !Number.isInteger(answer)) continue
    if (chosen < -1 || chosen > 20 || answer < -1 || answer > 20) continue
    cleanResults.push({
      id,
      chosen,
      answer,
      correct: Boolean(row.correct),
      explanation: typeof row.explanation === "string" ? row.explanation.slice(0, 500) : "",
    })
  }
  const closed = quiz.closed === true
  return {
    correct,
    total,
    passed: closed ? false : isPassing(correct, total),
    closed,
    results: cleanResults,
  }
}

export function sanitizeProgress(value: unknown): ProgressState {
  const progress = asRecord(value) ?? {}
  const readingIn = asRecord(progress.reading) ?? {}
  const quizzesIn = asRecord(progress.quizzes) ?? {}
  const reading: ProgressState["reading"] = {}
  const quizzes: ProgressState["quizzes"] = {}

  for (const [key, done] of Object.entries(readingIn).slice(0, 200)) {
    if (readingKey.test(key)) reading[key] = Boolean(done)
  }
  for (const [key, quiz] of Object.entries(quizzesIn).slice(0, 200)) {
    if (!quizKeyPattern.test(key)) continue
    const clean = sanitizeQuiz(quiz)
    if (clean) quizzes[key] = clean
  }

  const clean = { reading, quizzes }
  if (JSON.stringify(clean).length > 48_000) return emptyProgress()
  return clean
}

async function sessionClient() {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()
  if (!data.user) return null
  return { supabase, userId: data.user.id }
}

export async function loadAccountProgress(): Promise<
  | { status: "anonymous" }
  | { status: "unavailable" }
  | { status: "ready"; rows: Record<string, ProgressState> }
> {
  const session = await sessionClient()
  if (!session) return { status: "anonymous" }

  const { data, error } = await session.supabase
    .from("certification_progress")
    .select("course_slug, progress")
    .eq("user_id", session.userId)

  if (error || !data) return { status: "unavailable" }

  const known = new Set(listCourses().map((course) => course.slug))
  const rows: Record<string, ProgressState> = {}
  for (const row of data) {
    if (typeof row.course_slug !== "string" || !known.has(row.course_slug)) continue
    rows[row.course_slug] = sanitizeProgress(row.progress)
  }
  return { status: "ready", rows }
}

export async function saveAccountProgress(courseSlug: string, incoming: unknown) {
  if (!knownCourse(courseSlug)) return null
  const session = await sessionClient()
  if (!session) return null

  const { data: existing, error: readError } = await session.supabase
    .from("certification_progress")
    .select("progress")
    .eq("user_id", session.userId)
    .eq("course_slug", courseSlug)
    .maybeSingle()

  if (readError) return null

  const merged = mergeProgress(
    sanitizeProgress(existing?.progress),
    sanitizeProgress(incoming),
  )

  const { error } = await session.supabase.from("certification_progress").upsert(
    {
      user_id: session.userId,
      course_slug: courseSlug,
      progress: merged,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,course_slug" },
  )

  if (error) return null
  return merged
}
