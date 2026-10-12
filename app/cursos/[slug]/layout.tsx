import { notFound } from "next/navigation"

import { ProgressProvider } from "@/components/lms/progress-provider"
import { getCourse, listCourses } from "@/lib/lms/courses"

export const instant = false

export function generateStaticParams() {
  return listCourses().map((course) => ({ slug: course.slug }))
}

export default async function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) notFound()

  return <ProgressProvider courseSlug={course.slug}>{children}</ProgressProvider>
}
