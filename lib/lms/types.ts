export type QuizQuestion = {
  id: string
  prompt: string
  choices: string[]
  /** Índice de la opción correcta, empezando en 0. */
  answer: number
  explanation: string
}

export type QuizQuestionPublic = {
  id: string
  prompt: string
  choices: string[]
}

export type ReadingBlock = {
  type: "reading"
  markdown: string
}

export type QuizBlock = {
  type: "quiz"
  quizIndex: number
  questions: QuizQuestion[]
}

export type ContentBlock = ReadingBlock | QuizBlock

export type CourseModule = {
  slug: string
  order: number
  title: string
  summary: string
  durationMinutes: number
  blocks: ContentBlock[]
  sections: SectionOutline[]
}

export type CourseUnit = {
  slug: string
  order: number
  title: string
  summary: string
  modules: CourseModule[]
}

export type Course = {
  slug: string
  title: string
  summary: string
  description: string
  level: string
  format: string
  units: CourseUnit[]
}

export type SectionOutline = {
  slug: string
  title: string
  kind: "reading" | "quiz"
}

export type ModuleOutline = {
  slug: string
  title: string
  summary: string
  durationMinutes: number
  quizCount: number
  questionCount: number
  sections: SectionOutline[]
}

export type UnitOutline = {
  slug: string
  title: string
  summary: string
  modules: ModuleOutline[]
}

export type SyllabusData = {
  courseSlug: string
  units: UnitOutline[]
}

export function quizCount(module: { blocks: ContentBlock[] }) {
  return module.blocks.filter((block) => block.type === "quiz").length
}

export function questionCount(module: { blocks: ContentBlock[] }) {
  return module.blocks.reduce(
    (total, block) =>
      total + (block.type === "quiz" ? block.questions.length : 0),
    0,
  )
}

export function toSyllabus(course: Course): SyllabusData {
  return {
    courseSlug: course.slug,
    units: course.units.map((unit) => ({
      slug: unit.slug,
      title: unit.title,
      summary: unit.summary,
      modules: unit.modules.map((module) => ({
        slug: module.slug,
        title: module.title,
        summary: module.summary,
        durationMinutes: module.durationMinutes,
        quizCount: quizCount(module),
        questionCount: questionCount(module),
        sections: module.sections,
      })),
    })),
  }
}

export function flattenModules(course: Course) {
  return course.units.flatMap((unit) =>
    unit.modules.map((module) => ({ unit, module })),
  )
}
