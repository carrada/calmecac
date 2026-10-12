"use server"

import { loadAccountProgress, saveAccountProgress } from "@/lib/lms/progress-db"
import type { ProgressState } from "@/lib/lms/progress"

export async function loadCertificationProgress() {
  const result = await loadAccountProgress()
  if (result.status !== "ready") return null
  return result.rows
}

export async function saveCertificationProgress(
  courseSlug: string,
  progress: ProgressState,
) {
  const saved = await saveAccountProgress(courseSlug, progress)
  if (!saved) return null
  return { progress: saved }
}
