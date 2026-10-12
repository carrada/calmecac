import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { join } from "node:path"

import fontkit from "@pdf-lib/fontkit"
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib"

const teal = rgb(0, 0x80 / 255, 0x80 / 255)
const amber = rgb(1, 0xbf / 255, 0)
const ink = rgb(0x10 / 255, 0x21 / 255, 0x20 / 255)
const paper = rgb(0xf4 / 255, 0xf7 / 255, 0xf6 / 255)

function asset(path: string) {
  return readFileSync(join(process.cwd(), path))
}

export function certificateSeries(userId: string, courseSlug: string) {
  const hash = createHash("sha256").update(`${userId}:${courseSlug}`).digest()
  const serial = hash.readUInt32BE(0) % 1_000_000
  return `CAL-2026-${String(serial).padStart(6, "0")}`
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = []
  let current = ""
  for (const word of text.split(" ")) {
    const next = current ? `${current} ${word}` : word
    if (current && font.widthOfTextAtSize(next, size) > maxWidth) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines.length > 0 ? lines : [text]
}

function fitSize(text: string, font: PDFFont, max: number, min: number, maxWidth: number) {
  let size = max
  while (size > min && font.widthOfTextAtSize(text, size) > maxWidth) size -= 0.5
  return size
}

export async function buildCertificatePdf(input: {
  nombre: string
  curso: string
  calificacion: string
  serie: string
}) {
  const pdf = await PDFDocument.create()
  pdf.registerFontkit(fontkit)
  pdf.setTitle(`Certificado CALMECAC · ${input.nombre}`)
  pdf.setAuthor("CALMECAC")
  pdf.setSubject(input.curso)
  pdf.setCreator("CALMECAC")

  const page = pdf.addPage([841.89, 595.28])
  const width = page.getWidth()
  const height = page.getHeight()
  const display = await pdf.embedFont(asset("certificates/fonts/ProtestGuerrilla-Regular.ttf"), {
    subset: true,
  })
  const body = await pdf.embedFont(asset("certificates/fonts/Poppins-Regular.ttf"), {
    subset: true,
  })
  const bold = await pdf.embedFont(asset("certificates/fonts/Poppins-Bold.ttf"), {
    subset: true,
  })
  const emblem = await pdf.embedPng(asset("public/brand/emblem.png"))

  page.drawRectangle({ x: 0, y: 0, width, height, color: paper })
  page.drawRectangle({
    x: 32.6,
    y: 32.6,
    width: width - 65.2,
    height: height - 65.2,
    borderColor: teal,
    borderWidth: 3.2,
  })
  page.drawRectangle({
    x: 41.1,
    y: 41.1,
    width: width - 82.2,
    height: height - 82.2,
    borderColor: amber,
    borderWidth: 1.1,
  })

  const emblemHeight = 89.3
  const emblemWidth = (emblem.width / emblem.height) * emblemHeight
  const emblemBottom = height - 96 - emblemHeight
  page.drawImage(emblem, {
    x: (width - emblemWidth) / 2,
    y: emblemBottom,
    width: emblemWidth,
    height: emblemHeight,
  })

  let y = emblemBottom - 36
  y = drawCentered(page, "Certificado", display, 34, y, width, ink)
  y -= 22
  y = drawCentered(page, "CALMECAC · Escuela de formación", body, 14, y, width, teal)
  y -= 18
  y = drawCentered(page, "Credencial privada de habilidad", body, 11, y, width, ink)
  y -= 32
  y = drawCentered(page, "Se otorga a", body, 16, y, width, ink)
  y -= 30
  const nameSize = fitSize(input.nombre, display, 26, 14, width - 140)
  y = drawCentered(page, input.nombre, display, nameSize, y, width, ink)
  y -= 32
  y = drawCentered(page, "por concluir el curso", body, 16, y, width, ink)
  y -= 26
  const courseSize = 18
  const courseLines = wrap(input.curso, display, courseSize, width - 160)
  for (const line of courseLines) {
    y = drawCentered(page, line, display, courseSize, y, width, teal)
    y -= 24
  }

  y -= 8
  drawPair(page, bold, body, "Calificación", input.calificacion, width / 2 - 120, y)
  drawPair(page, bold, body, "Número de serie", input.serie, width / 2 + 120, y)

  return pdf.save()
}

function drawCentered(
  page: PDFPage,
  text: string,
  font: PDFFont,
  size: number,
  baseline: number,
  width: number,
  color: ReturnType<typeof rgb>,
) {
  const textWidth = font.widthOfTextAtSize(text, size)
  page.drawText(text, {
    x: (width - textWidth) / 2,
    y: baseline,
    size,
    font,
    color,
  })
  return baseline
}

function drawPair(
  page: PDFPage,
  labelFont: PDFFont,
  valueFont: PDFFont,
  label: string,
  value: string,
  centerX: number,
  baseline: number,
) {
  const labelWidth = labelFont.widthOfTextAtSize(label, 11)
  const valueWidth = valueFont.widthOfTextAtSize(value, 16)
  page.drawText(label, {
    x: centerX - labelWidth / 2,
    y: baseline,
    size: 11,
    font: labelFont,
    color: teal,
  })
  page.drawText(value, {
    x: centerX - valueWidth / 2,
    y: baseline - 22,
    size: 16,
    font: valueFont,
    color: ink,
  })
}
