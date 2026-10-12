"use client"

import { createContext, useContext, useSyncExternalStore } from "react"

import {
  parseProgress,
  quizKey,
  readProgress,
  readProgressRaw,
  writeProgress,
  type ProgressState,
  type SavedQuiz,
} from "@/lib/lms/progress"

type ProgressContextValue = {
  courseSlug: string
  progress: ProgressState
  setReading: (unitSlug: string, moduleSlug: string, done: boolean) => void
  saveQuiz: (
    unitSlug: string,
    moduleSlug: string,
    quizIndex: number,
    quiz: SavedQuiz,
  ) => void
  clearQuiz: (unitSlug: string, moduleSlug: string, quizIndex: number) => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function subscribe(onStoreChange: () => void) {
  window.addEventListener("calmecac-progress", onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener("calmecac-progress", onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

export function useStoredProgress(courseSlug: string) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readProgressRaw(courseSlug),
    () => "",
  )
  return parseProgress(raw)
}

export function ProgressProvider({
  courseSlug,
  children,
}: {
  courseSlug: string
  children: React.ReactNode
}) {
  const progress = useStoredProgress(courseSlug)

  const value: ProgressContextValue = {
    courseSlug,
    progress,
    setReading(unitSlug, moduleSlug, done) {
      const current = readProgress(courseSlug)
      writeProgress(courseSlug, {
        ...current,
        reading: { ...current.reading, [`${unitSlug}/${moduleSlug}`]: done },
      })
    },
    saveQuiz(unitSlug, moduleSlug, quizIndex, quiz) {
      const current = readProgress(courseSlug)
      writeProgress(courseSlug, {
        ...current,
        quizzes: {
          ...current.quizzes,
          [quizKey(unitSlug, moduleSlug, quizIndex)]: quiz,
        },
      })
    },
    clearQuiz(unitSlug, moduleSlug, quizIndex) {
      const current = readProgress(courseSlug)
      const quizzes = { ...current.quizzes }
      delete quizzes[quizKey(unitSlug, moduleSlug, quizIndex)]
      writeProgress(courseSlug, { ...current, quizzes })
    },
  }

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  )
}

export function useCourseProgress() {
  const value = useContext(ProgressContext)
  if (!value) {
    throw new Error("El progreso del curso solo está disponible dentro del curso.")
  }
  return value
}
