import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ModuleToolbar } from "@/components/lms/module-toolbar"
import { Quiz } from "@/components/lms/quiz"
import { Reading } from "@/components/lms/reading"
import { Syllabus } from "@/components/lms/syllabus"
import { getModuleContent, listModuleParams } from "@/lib/lms/courses"
import { flattenModules, quizCount, toSyllabus } from "@/lib/lms/types"

export const instant = false

export async function generateStaticParams(props?: {
  params?: Promise<{ slug?: string }> | { slug?: string }
}) {
  const parent = props?.params ? await props.params : undefined
  const modules = listModuleParams()
  if (!parent?.slug) return modules
  return modules
    .filter((item) => item.slug === parent.slug)
    .map(({ unit, module }) => ({ unit, module }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; unit: string; module: string }>
}): Promise<Metadata> {
  const { slug, unit, module } = await params
  const found = getModuleContent(slug, unit, module)
  if (!found) return { title: "Módulo" }
  return {
    title: found.module.title,
    description: found.module.summary || found.course.summary,
  }
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string; unit: string; module: string }>
}) {
  const { slug, unit: unitSlug, module: moduleSlug } = await params
  const found = getModuleContent(slug, unitSlug, moduleSlug)
  if (!found) notFound()

  const { course, unit, module } = found
  const flat = flattenModules(course)
  const index = flat.findIndex(
    (item) => item.unit.slug === unit.slug && item.module.slug === module.slug,
  )
  const previous = index > 0 ? flat[index - 1] : null
  const nextItem = index >= 0 && index < flat.length - 1 ? flat[index + 1] : null

  const hrefFor = (item: (typeof flat)[number]) =>
    `/cursos/${course.slug}/${item.unit.slug}/${item.module.slug}`

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-14">
      <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-auto">
        <Syllabus
          syllabus={toSyllabus(course)}
          active={{ unit: unit.slug, module: module.slug }}
        />
      </aside>
      <article className="min-w-0">
        <p className="text-sm text-ink-soft">
          <Link href="/cursos" className="hover:text-ink">
            Cursos
          </Link>
          {" · "}
          <Link href={`/cursos/${course.slug}`} className="hover:text-ink">
            {course.title}
          </Link>
          {" · "}
          {unit.title}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink">{module.title}</h1>
        {module.summary ? (
          <p className="mt-3 max-w-2xl text-lg leading-8 text-ink-soft">{module.summary}</p>
        ) : null}
        <p className="mt-3 text-sm text-teal">
          {module.durationMinutes} min
          {quizCount(module) > 0 ? " · Incluye examen de repaso" : ""}
        </p>
        <div className="mt-8 max-w-2xl">
          {module.blocks.map((block, blockIndex) =>
            block.type === "reading" ? (
              <Reading key={`reading-${blockIndex}`} source={block.markdown} />
            ) : (
              <Quiz
                key={`quiz-${block.quizIndex}`}
                unitSlug={unit.slug}
                moduleSlug={module.slug}
                quizIndex={block.quizIndex}
                questions={block.questions.map(({ id, prompt, choices }) => ({
                  id,
                  prompt,
                  choices,
                }))}
              />
            ),
          )}
          <ModuleToolbar
            unitSlug={unit.slug}
            moduleSlug={module.slug}
            quizCount={quizCount(module)}
            previous={
              previous
                ? { href: hrefFor(previous), title: previous.module.title }
                : null
            }
            next={
              nextItem
                ? { href: hrefFor(nextItem), title: nextItem.module.title }
                : null
            }
          />
        </div>
      </article>
    </div>
  )
}
