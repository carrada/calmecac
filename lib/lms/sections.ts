import type { CourseModule } from "./types"

export type ModuleSection = {
  slug: string
  title: string
  kind: "reading" | "quiz"
  markdown: string
  quizIndex: number | null
}

function slugify(title: string) {
  const text = title
    .toLocaleLowerCase("es-MX")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
    .replace(/-$/g, "")
  return text || "seccion"
}

function withoutOpeningTitle(body: string) {
  return body.replace(/^#\s+.+\n+/, "").trim()
}

function splitReading(markdown: string, fallbackTitle: string) {
  const level = sectionLevel(markdown)
  const pattern = level === 3 ? /^###\s+(.+)$/gm : /^##\s+(.+)$/gm
  const matches = [...markdown.matchAll(pattern)]
  if (matches.length === 0) {
    const body = withoutOpeningTitle(markdown.trim())
    return body ? [{ title: fallbackTitle, body }] : []
  }

  const parts: { title: string; body: string }[] = []
  const intro = withoutOpeningTitle(markdown.slice(0, matches[0].index).trim())
  if (intro) parts.push({ title: fallbackTitle, body: intro })

  matches.forEach((match, index) => {
    const start = (match.index ?? 0) + match[0].length
    const end = matches[index + 1]?.index ?? markdown.length
    parts.push({
      title: match[1].replace(/\s+/g, " ").trim(),
      body: markdown.slice(start, end).trim(),
    })
  })
  return parts
}

function isQuizLabel(title: string) {
  return /quiz|examen/i.test(title)
}

function sectionLevel(markdown: string): 2 | 3 {
  const real = (level: 2 | 3) =>
    [...markdown.matchAll(level === 2 ? /^##\s+(.+)$/gm : /^###\s+(.+)$/gm)].filter(
      (match) => !isQuizLabel(match[1]),
    )
  if (real(2).length > 0) return 2
  if (real(3).length > 0) return 3
  return 2
}

export function moduleSections(module: CourseModule): ModuleSection[] {
  const sections: ModuleSection[] = []
  let quizIntro = ""

  for (const block of module.blocks) {
    if (block.type === "quiz") {
      sections.push({
        slug: "examen",
        title: "Examen",
        kind: "quiz",
        markdown: quizIntro,
        quizIndex: block.quizIndex,
      })
      quizIntro = ""
      continue
    }

    for (const part of splitReading(block.markdown, module.title)) {
      if (isQuizLabel(part.title)) {
        quizIntro = [quizIntro, part.body].filter(Boolean).join("\n\n")
        continue
      }
      if (!part.body.trim()) continue
      sections.push({
        slug: slugify(part.title),
        title: part.title,
        kind: "reading",
        markdown: part.body,
        quizIndex: null,
      })
    }
  }

  if (sections.length === 0) {
    sections.push({
      slug: "lectura",
      title: module.title,
      kind: "reading",
      markdown: "",
      quizIndex: null,
    })
  }

  const used = new Set<string>()
  return sections.map((section) => {
    let slug = section.slug
    let suffix = 2
    while (used.has(slug)) {
      slug = `${section.slug}-${suffix}`
      suffix += 1
    }
    used.add(slug)
    return { ...section, slug }
  })
}
