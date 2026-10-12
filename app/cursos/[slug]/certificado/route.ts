import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import {
  certificateAward,
  certificateModules,
  certificateName,
  gradeLabel,
} from "@/lib/lms/certificate"
import { buildCertificatePdf, certificateSeries } from "@/lib/lms/certificate-pdf"
import { getCourse } from "@/lib/lms/courses"
import { loadAccountProgress } from "@/lib/lms/progress-db"
import { emptyProgress } from "@/lib/lms/progress"
import { createClient } from "@/utils/supabase/server"

function notice(text: string, status: number) {
  const safe = text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
  const body = `<!doctype html><html lang="es-MX"><meta charset="utf-8"><title>Certificado · CALMECAC</title><body style="font-family:sans-serif;padding:2rem;max-width:36rem"><p>${safe}</p><p><a href="/cuenta">Volver a mi cuenta</a></p></body></html>`
  return new NextResponse(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  })
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return notice("Ese curso no está publicado.", 404)

  const nombre = certificateName(new URL(request.url).searchParams.get("nombre") ?? "")
  if (!nombre) {
    return notice("Escribe tu nombre y tus apellidos, solo con letras.", 400)
  }

  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()
  if (!data.user) {
    const login = new URL("/ingresar", request.url)
    login.searchParams.set("next", "/cuenta")
    return NextResponse.redirect(login)
  }

  const account = await loadAccountProgress()
  const progress = account.status === "ready" ? (account.rows[slug] ?? emptyProgress()) : emptyProgress()
  const award = certificateAward(progress, certificateModules(course))

  if (!award.ready) {
    if (award.reason === "modules") {
      const modules =
        award.remaining === 1
          ? "Termina el módulo que falta"
          : `Termina los ${award.remaining} módulos que faltan`
      return notice(
        `El examen final ya está aprobado. ${modules} para generar el certificado.`,
        409,
      )
    }
    if (account.status !== "ready") {
      return notice(
        "Tu avance todavía no está en la cuenta. Espera unos segundos y vuelve a descargar.",
        409,
      )
    }
    return notice("El certificado se genera al terminar el curso y aprobar el examen final.", 403)
  }

  await supabase.auth.updateUser({ data: { certificado_nombre: nombre } })

  let bytes: Uint8Array
  try {
    bytes = await buildCertificatePdf({
      nombre,
      curso: course.title,
      calificacion: gradeLabel(award.correct, award.total),
      serie: certificateSeries(data.user.id, course.slug),
    })
  } catch {
    return notice("No se pudo generar el certificado. Inténtalo de nuevo.", 500)
  }

  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'attachment; filename="certificado-calmecac.pdf"',
      "cache-control": "private, no-store",
    },
  })
}
