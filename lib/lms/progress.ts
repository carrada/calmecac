export const PASSING_RATIO = 0.7

export type SavedQuiz = {
  correct: number
  total: number
  passed: boolean
  /** El intento se cerró por salir de la página. No aprueba. */
  closed?: boolean
  results: Array<{
    id: string
    chosen: number
    answer: number
    correct: boolean
    explanation: string
  }>
}

export type ProgressState = {
  reading: Record<string, boolean>
  quizzes: Record<string, SavedQuiz>
}

export function emptyProgress(): ProgressState {
  return { reading: {}, quizzes: {} }
}

export function moduleKey(unitSlug: string, moduleSlug: string) {
  return `${unitSlug}/${moduleSlug}`
}

export function quizKey(unitSlug: string, moduleSlug: string, quizIndex: number) {
  return `${moduleKey(unitSlug, moduleSlug)}#${quizIndex}`
}

export function isPassing(correct: number, total: number) {
  if (total <= 0) return true
  return correct / total >= PASSING_RATIO
}

export function isModuleComplete(
  progress: ProgressState,
  unitSlug: string,
  moduleSlug: string,
  quizCount: number,
) {
  if (!progress.reading[moduleKey(unitSlug, moduleSlug)]) return false
  for (let index = 0; index < quizCount; index += 1) {
    if (!progress.quizzes[quizKey(unitSlug, moduleSlug, index)]?.passed) {
      return false
    }
  }
  return true
}

export function moduleStatus(
  progress: ProgressState,
  unitSlug: string,
  moduleSlug: string,
  quizCount: number,
) {
  const readingDone = Boolean(progress.reading[moduleKey(unitSlug, moduleSlug)])
  const quizzes = Array.from({ length: quizCount }, (_, index) => {
    return progress.quizzes[quizKey(unitSlug, moduleSlug, index)]
  })
  const quizPassed = quizCount === 0 || quizzes.every((quiz) => quiz?.passed)
  const quizStarted = quizzes.some(Boolean)

  if (readingDone && quizPassed) return "complete" as const
  if (readingDone || quizStarted) return "started" as const
  return "new" as const
}

const storageKey = (courseSlug: string) => `calmecac:progress:${courseSlug}`

export function readProgressRaw(courseSlug: string) {
  if (typeof window === "undefined") return ""
  return window.localStorage.getItem(storageKey(courseSlug)) ?? ""
}

export function parseProgress(raw: string): ProgressState {
  if (!raw) return emptyProgress()
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      reading: parsed.reading ?? {},
      quizzes: parsed.quizzes ?? {},
    }
  } catch {
    return emptyProgress()
  }
}

export function readProgress(courseSlug: string) {
  return parseProgress(readProgressRaw(courseSlug))
}

export function writeProgress(courseSlug: string, progress: ProgressState) {
  window.localStorage.setItem(storageKey(courseSlug), JSON.stringify(progress))
  window.dispatchEvent(
    new CustomEvent("calmecac-progress", { detail: courseSlug }),
  )
}

function quizRank(quiz: SavedQuiz) {
  return (quiz.passed ? 1000 : 0) + quiz.correct
}

export function mergeProgress(local: ProgressState, remote: ProgressState): ProgressState {
  const reading = { ...local.reading }
  for (const [key, done] of Object.entries(remote.reading)) {
    if (done || !(key in reading)) reading[key] = done
  }

  const quizzes = { ...local.quizzes }
  for (const [key, quiz] of Object.entries(remote.quizzes)) {
    const current = quizzes[key]
    if (!current || quizRank(quiz) >= quizRank(current)) quizzes[key] = quiz
  }

  return { reading, quizzes }
}

export function sameProgress(left: ProgressState, right: ProgressState) {
  return JSON.stringify(left) === JSON.stringify(right)
}
