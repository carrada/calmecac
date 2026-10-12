import matter from "gray-matter"
import { load as loadYaml } from "js-yaml"

import type { ContentBlock, QuizQuestion } from "./types"

const QUIZ_FENCE = /```quiz(?:[ \t]+[^\n]*)?\r?\n([\s\S]*?)```/g

export class CourseContentError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "CourseContentError"
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return {}
}

export function readString(
  data: Record<string, unknown>,
  key: string,
  fallback = "",
) {
  const value = data[key]
  return typeof value === "string" && value.trim() ? value.trim() : fallback
}

export function readNumber(
  data: Record<string, unknown>,
  key: string,
  fallback: number,
) {
  const value = data[key]
  if (typeof value === "number" && Number.isFinite(value)) return value
  if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) {
    return Number(value)
  }
  return fallback
}

function resolveAnswer(
  answer: unknown,
  choices: string[],
  filePath: string,
  questionId: string,
) {
  if (typeof answer === "number" && Number.isInteger(answer)) {
    if (answer >= 0 && answer < choices.length) return answer
  }

  if (typeof answer === "string") {
    const trimmed = answer.trim()
    const asNumber = Number(trimmed)
    if (
      trimmed !== "" &&
      Number.isInteger(asNumber) &&
      String(asNumber) === trimmed &&
      asNumber >= 0 &&
      asNumber < choices.length
    ) {
      return asNumber
    }

    const byText = choices.findIndex((choice) => choice === trimmed)
    if (byText >= 0) return byText
  }

  throw new CourseContentError(
    `En ${filePath}, la pregunta "${questionId}" necesita answer como índice (0 es la primera opción) o como el texto exacto de la opción correcta.`,
  )
}

export function parseQuizYaml(source: string, filePath: string): QuizQuestion[] {
  let loaded: unknown
  try {
    loaded = loadYaml(source)
  } catch (error) {
    const message = error instanceof Error ? error.message : "YAML inválido"
    throw new CourseContentError(
      `No pude leer el examen de ${filePath}: ${message}`,
    )
  }

  const items = Array.isArray(loaded) ? loaded : loaded == null ? [] : [loaded]
  if (items.length === 0) {
    throw new CourseContentError(
      `El examen de ${filePath} no tiene preguntas.`,
    )
  }

  const seen = new Set<string>()

  return items.map((item, index) => {
    const record = asRecord(item)
    const id = readString(record, "id", `pregunta-${index + 1}`)
    if (seen.has(id)) {
      throw new CourseContentError(
        `En ${filePath} hay dos preguntas con el id "${id}".`,
      )
    }
    seen.add(id)

    const prompt = readString(record, "prompt") || readString(record, "question")
    if (!prompt) {
      throw new CourseContentError(
        `En ${filePath}, la pregunta "${id}" no tiene prompt.`,
      )
    }

    const rawChoices = record.choices ?? record.options
    if (!Array.isArray(rawChoices) || rawChoices.length < 2) {
      throw new CourseContentError(
        `En ${filePath}, la pregunta "${id}" necesita al menos dos opciones en choices.`,
      )
    }

    const choices = rawChoices.map((choice, choiceIndex) => {
      if (typeof choice !== "string" || !choice.trim()) {
        throw new CourseContentError(
          `En ${filePath}, la opción ${choiceIndex + 1} de "${id}" está vacía.`,
        )
      }
      return choice.trim()
    })

    return {
      id,
      prompt,
      choices,
      answer: resolveAnswer(record.answer, choices, filePath, id),
      explanation: readString(record, "explanation"),
    }
  })
}

export function parseModuleSource(raw: string, filePath: string) {
  const parsed = matter(raw)
  const data = asRecord(parsed.data)
  const blocks: ContentBlock[] = []
  let quizIndex = 0
  let cursor = 0

  for (const match of parsed.content.matchAll(QUIZ_FENCE)) {
    const start = match.index ?? 0
    const reading = parsed.content.slice(cursor, start).trim()
    if (reading) blocks.push({ type: "reading", markdown: reading })

    blocks.push({
      type: "quiz",
      quizIndex,
      questions: parseQuizYaml(match[1] ?? "", filePath),
    })
    quizIndex += 1
    cursor = start + match[0].length
  }

  const rest = parsed.content.slice(cursor).trim()
  if (rest) blocks.push({ type: "reading", markdown: rest })

  return { data, blocks }
}
