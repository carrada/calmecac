import { redirect, notFound } from "next/navigation"

import { getModuleContent, listModuleParams } from "@/lib/lms/courses"

export const instant = false

export async function generateStaticParams(props?: {
  params?: Promise<{ slug?: string }> | { slug?: string }
}) {
  const parent = props?.params ? await props.params : undefined
  const modules = listModuleParams()
  const matched = parent?.slug
    ? modules.filter((item) => item.slug === parent.slug)
    : modules
  const source = matched.length > 0 ? matched : modules
  if (!parent?.slug) return source
  return source.map(({ unit, module }) => ({ unit, module }))
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string; unit: string; module: string }>
}) {
  const { slug, unit, module } = await params
  const found = getModuleContent(slug, unit, module)
  if (!found) notFound()
  const first = found.module.sections[0]
  redirect(`/cursos/${slug}/${unit}/${module}/${first?.slug ?? "lectura"}`)
}
