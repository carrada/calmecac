"use client"

import { useEffect } from "react"

import {
  loadCertificationProgress,
  saveCertificationProgress,
} from "@/app/cursos/progress-actions"
import { mergeProgress, readProgress, sameProgress, writeProgress } from "@/lib/lms/progress"

export function AccountProgressSync() {
  useEffect(() => {
    let cancelled = false

    void loadCertificationProgress().then((remote) => {
      if (cancelled || !remote) return
      for (const [courseSlug, progress] of Object.entries(remote)) {
        const merged = mergeProgress(readProgress(courseSlug), progress)
        if (!sameProgress(merged, readProgress(courseSlug))) {
          writeProgress(courseSlug, merged)
        }
      }
    })

    let timer = 0
    const onProgress = (event: Event) => {
      const courseSlug = (event as CustomEvent<string>).detail
      if (typeof courseSlug !== "string") return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const current = readProgress(courseSlug)
        void saveCertificationProgress(courseSlug, current).then((saved) => {
          if (!saved) return
          const latest = readProgress(courseSlug)
          const merged = mergeProgress(latest, saved.progress)
          if (!sameProgress(merged, latest)) writeProgress(courseSlug, merged)
        })
      }, 400)
    }

    window.addEventListener("calmecac-progress", onProgress)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      window.removeEventListener("calmecac-progress", onProgress)
    }
  }, [])

  return null
}
