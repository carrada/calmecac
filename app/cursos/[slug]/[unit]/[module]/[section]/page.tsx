import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ModuleToolbar } from "@/components/lms/module-toolbar"
import { Quiz } from "@/components/lms/quiz"
import { Reading } from "@/components/lms/reading"
import { Syllabus } from "@/components/lms/syllabus"
import { UnitProgress } from "@/components/lms/unit-progress"
import { JsonLd } from "@/components/seo/json-ld"
import { certificateModules, isFinalExamModule } from "@/lib/lms/certificate"
import { getModuleContent, listSectionParams } from "@/lib/lms/courses"
import { moduleSections } from "@/lib/lms/sections"
import { breadcrumbSchema, graph, learningResourceSchema } from "@/lib/seo/schema"
import { pageMetadata } from "@/lib/seo/site"
import { flattenModules, quizCount, toSyllabus } from "@/lib/lms/types"

export const instant = false

export async function generateStaticParams(props?: {
  params?:
    | Promise<{ slug?: string; unit?: string; module?: string }>
    | { slug?: string; unit?: string; module?: string }
}) {
  const parent = props?.params ? await props.params : undefined
  const sections = listSectionParams()
  const matched = sections.filter((item) => {
    if (parent?.slug && item.slug !== parent.slug) return false
    if (parent?.unit && item.unit !== parent.unit) return false
    if (parent?.module && item.module !== parent.module) return false
    return true
  })
  const source = matched.length > 0 ? matched : sections
  if (parent?.module) return source.map(({ section }) => ({ section }))
  if (parent?.unit) {
    return source.map(({ module, section }) => ({ module, section }))
  }
  if (parent?.slug) {
    return source.map(({ unit, module, section }) => ({ unit, module, section }))
  }
  return source
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; unit: string; module: string; section: string }>
}): Promise<Metadata> {
  const { slug, unit, module, section } = await params
  const found = getModuleContent(slug, unit, module)
  const outline = found?.module.sections.find((item) => item.slug === section)
  if (!found || !outline) return { title: "Sección", robots: { index: false, follow: false } }
  const path = `/cursos/${slug}/${unit}/${module}/${section}`
  const description = `${outline.title}. Parte del curso gratuito ${found.course.title}, de CALMECAC.`
  return pageMetadata({
    title: outline.title,
    description,
    path,
    index: outline.kind !== "quiz",
  })
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string; unit: string; module: string; section: string }>
}) {
  const { slug, unit: unitSlug, module: moduleSlug, section: sectionSlug } =
    await params
  const found = getModuleContent(slug, unitSlug, moduleSlug)
  const section = found
    ? moduleSections(found.module).find((item) => item.slug === sectionSlug)
    : null
  if (!found || !section) notFound()

  const { course, unit, module } = found
  const sections = moduleSections(module)
  const index = sections.findIndex((item) => item.slug === section.slug)
  const previousSection = index > 0 ? sections[index - 1] : null
  const nextSection = index >= 0 && index < sections.length - 1 ? sections[index + 1] : null
  const flat = flattenModules(course)
  const moduleIndex = flat.findIndex(
    (item) => item.unit.slug === unit.slug && item.module.slug === module.slug,
  )
  const previousModule = moduleIndex > 0 ? flat[moduleIndex - 1] : null
  const nextModule =
    moduleIndex >= 0 && moduleIndex < flat.length - 1 ? flat[moduleIndex + 1] : null
  const lastReading = [...sections].reverse().find((item) => item.kind === "reading")
  const quiz = module.blocks.find(
    (block) => block.type === "quiz" && block.quizIndex === section.quizIndex,
  )

  const hrefFor = (moduleSlug: string, sectionSlug: string, unitSlug = unit.slug) =>
    `/cursos/${course.slug}/${unitSlug}/${moduleSlug}/${sectionSlug}`

  const previous = previousSection
    ? { href: hrefFor(module.slug, previousSection.slug), title: previousSection.title }
    : previousModule
      ? {
          href: hrefFor(
            previousModule.module.slug,
            previousModule.module.sections.at(-1)?.slug ?? "lectura",
            previousModule.unit.slug,
          ),
          title: previousModule.module.sections.at(-1)?.title ?? previousModule.module.title,
        }
      : null

  const next = nextSection
    ? { href: hrefFor(module.slug, nextSection.slug), title: nextSection.title }
    : nextModule
      ? {
          href: hrefFor(
            nextModule.module.slug,
            nextModule.module.sections[0]?.slug ?? "lectura",
            nextModule.unit.slug,
          ),
          title: nextModule.module.sections[0]?.title ?? nextModule.module.title,
        }
      : { href: "/agradecimiento", title: "Agradecimiento" }

  const syllabus = toSyllabus(course)

  const sectionPath = `/cursos/${course.slug}/${unit.slug}/${module.slug}/${section.slug}`

  return (
    <>
    <JsonLd
      data={graph(
        breadcrumbSchema([
          { name: "Cursos", path: "/cursos" },
          { name: course.title, path: `/cursos/${course.slug}` },
          { name: section.title, path: sectionPath },
        ]),
        learningResourceSchema({
          name: section.title,
          description: `${section.title}. Parte del curso gratuito ${course.title}, de CALMECAC.`,
          path: sectionPath,
          courseTitle: course.title,
          coursePath: `/cursos/${course.slug}`,
          kind: section.kind,
        }),
      )}
    />
    <UnitProgress
      syllabus={syllabus}
      active={{ unit: unit.slug, module: module.slug, section: section.slug }}
    />
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-14">
      <aside className="order-2 lg:sticky lg:top-32 lg:order-1 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-auto">
        <Syllabus
          syllabus={syllabus}
          active={{ unit: unit.slug, module: module.slug, section: section.slug }}
        />
      </aside>
      <article className="order-1 min-w-0 lg:order-2">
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
          {" · "}
          {module.title}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink">{section.title}</h1>
        <p className="mt-3 text-sm text-teal">
          Sección {index + 1} de {sections.length}
          {section.kind === "quiz"
            ? isFinalExamModule(module.slug, module.title)
              ? " · Examen final"
              : " · Examen de repaso"
            : ""}
        </p>
        <div className="mt-8 max-w-2xl">
          {section.markdown ? <Reading source={section.markdown} /> : null}
          {section.kind === "quiz" && quiz && quiz.type === "quiz" ? (
            <Quiz
              unitSlug={unit.slug}
              moduleSlug={module.slug}
              quizIndex={quiz.quizIndex}
              questions={quiz.questions.map(({ id, prompt, choices }) => ({
                id,
                prompt,
                choices,
              }))}
              finalExam={
                isFinalExamModule(module.slug, module.title)
                  ? { modules: certificateModules(course) }
                  : null
              }
            />
          ) : null}
          <ModuleToolbar
            unitSlug={unit.slug}
            moduleSlug={module.slug}
            quizCount={quizCount(module)}
            showReading={lastReading?.slug === section.slug}
            previous={previous}
            next={next}
          />
        </div>
      </article>
    </div>
    </>
  )
}
