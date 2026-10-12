import "server-only"

import fs from "node:fs"
import path from "node:path"
import { cache } from "react"

import { parseModuleSource, readNumber, readString } from "./parse"
import { moduleSections } from "./sections"
import type { Course, CourseModule, CourseUnit } from "./types"

const COURSES_DIR = path.join(process.cwd(), "content", "courses")

function resolveInside(root: string, slug: string) {
  if (!slug || slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return null
  }
  const rootResolved = path.resolve(root)
  const full = path.resolve(root, slug)
  if (full !== rootResolved && !full.startsWith(rootResolved + path.sep)) {
    return null
  }
  return full
}

function orderFromName(name: string) {
  const match = /^(\d+)[-_.]?/.exec(name)
  return match ? Number.parseInt(match[1], 10) : 1000
}

function titleFromSlug(slug: string) {
  const stripped = slug.replace(/^\d+[-_]/, "").replace(/[-_]/g, " ").trim()
  if (!stripped) return slug
  return stripped.charAt(0).toLocaleUpperCase("es-MX") + stripped.slice(1)
}

function isModuleFile(name: string) {
  if (
    name === "course.md" ||
    name === "course.mdx" ||
    name === "unit.md" ||
    name === "unit.mdx"
  ) {
    return false
  }
  if (name.startsWith(".") || name.startsWith("_")) return false
  return name.endsWith(".md") || name.endsWith(".mdx")
}

function readIfExists(filePath: string) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null
}

function readMetaFile(directory: string, baseName: "course" | "unit") {
  const markdown = readIfExists(path.join(directory, `${baseName}.md`))
  if (markdown != null) {
    return { raw: markdown, filePath: path.join(directory, `${baseName}.md`) }
  }
  const mdx = readIfExists(path.join(directory, `${baseName}.mdx`))
  if (mdx != null) {
    return { raw: mdx, filePath: path.join(directory, `${baseName}.mdx`) }
  }
  return null
}

function loadModule(filePath: string, fileName: string): CourseModule {
  const slug = fileName.replace(/\.mdx?$/, "")
  const raw = fs.readFileSync(filePath, "utf8")
  const { data, blocks } = parseModuleSource(raw, filePath)
  const order = readNumber(data, "order", orderFromName(slug))

  const title = readString(data, "title", titleFromSlug(slug))
  const summary = readString(data, "summary")
  const durationMinutes = readNumber(data, "durationMinutes", 10)
  const draft = { title, blocks }
  const sections = moduleSections({
    slug,
    order,
    title,
    summary,
    durationMinutes,
    blocks,
    sections: [],
  }).map((section) => ({
    slug: section.slug,
    title: section.title,
    kind: section.kind,
  }))

  return {
    slug,
    order,
    title,
    summary,
    durationMinutes,
    blocks,
    sections,
  }
}

function loadUnit(courseDir: string, directoryName: string): CourseUnit {
  const unitDir = resolveInside(courseDir, directoryName)
  if (!unitDir) {
    throw new Error(`Unidad fuera de la carpeta del curso: ${directoryName}`)
  }

  const meta = readMetaFile(unitDir, "unit")
  const parsedMeta = meta ? parseModuleSource(meta.raw, meta.filePath) : null
  const data = parsedMeta?.data ?? {}
  const modules = fs
    .readdirSync(unitDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && isModuleFile(entry.name))
    .map((entry) => loadModule(path.join(unitDir, entry.name), entry.name))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, "es"))

  return {
    slug: directoryName,
    order: readNumber(data, "order", orderFromName(directoryName)),
    title: readString(data, "title", titleFromSlug(directoryName)),
    summary: readString(data, "summary"),
    modules,
  }
}

function loadCourse(slug: string): Course | null {
  const courseDir = resolveInside(COURSES_DIR, slug)
  if (!courseDir || !fs.existsSync(courseDir) || !fs.statSync(courseDir).isDirectory()) {
    return null
  }

  const meta = readMetaFile(courseDir, "course")
  if (!meta) return null

  const parsed = parseModuleSource(meta.raw, meta.filePath)
  const entries = fs.readdirSync(courseDir, { withFileTypes: true })
  const units = entries
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith(".") &&
        !entry.name.startsWith("_"),
    )
    .map((entry) => loadUnit(courseDir, entry.name))

  const looseModules = entries
    .filter((entry) => entry.isFile() && isModuleFile(entry.name))
    .map((entry) => loadModule(path.join(courseDir, entry.name), entry.name))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, "es"))

  if (looseModules.length > 0) {
    units.push({
      slug: "general",
      order: readNumber(parsed.data, "order", 0),
      title: "General",
      summary: "Módulos colocados directo en la carpeta del curso.",
      modules: looseModules,
    })
  }

  units.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, "es"))

  return {
    slug,
    title: readString(parsed.data, "title", titleFromSlug(slug)),
    summary: readString(parsed.data, "summary"),
    description: parsed.blocks
      .filter((block) => block.type === "reading")
      .map((block) => block.markdown)
      .join("\n\n"),
    level: readString(parsed.data, "level", "General"),
    format: readString(parsed.data, "format", "Certificación"),
    units,
  }
}

export const getCourse = cache(loadCourse)

export const listCourses = cache(() => {
  if (!fs.existsSync(COURSES_DIR)) return []
  return fs
    .readdirSync(COURSES_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith(".") &&
        !entry.name.startsWith("_"),
    )
    .map((entry) => loadCourse(entry.name))
    .filter((course): course is Course => course !== null)
    .sort((a, b) => a.title.localeCompare(b.title, "es"))
})

export function listModuleParams() {
  return listCourses().flatMap((course) =>
    course.units.flatMap((unit) =>
      unit.modules.map((module) => ({
        slug: course.slug,
        unit: unit.slug,
        module: module.slug,
      })),
    ),
  )
}

export function listSectionParams() {
  return listCourses().flatMap((course) =>
    course.units.flatMap((unit) =>
      unit.modules.flatMap((module) =>
        module.sections.map((section) => ({
          slug: course.slug,
          unit: unit.slug,
          module: module.slug,
          section: section.slug,
        })),
      ),
    ),
  )
}

export function getModuleContent(
  courseSlug: string,
  unitSlug: string,
  moduleSlug: string,
) {
  const course = getCourse(courseSlug)
  if (!course) return null
  const unit = course.units.find((item) => item.slug === unitSlug)
  const courseModule = unit?.modules.find((item) => item.slug === moduleSlug)
  if (!unit || !courseModule) return null
  return { course, unit, module: courseModule }
}
