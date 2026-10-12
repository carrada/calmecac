import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"

import { logout } from "@/app/auth/actions"
import { CertificateForm } from "@/components/lms/certificate-form"
import { certificateAward, certificateModules, certificateName } from "@/lib/lms/certificate"
import { listCourses } from "@/lib/lms/courses"
import { loadAccountProgress } from "@/lib/lms/progress-db"
import { isModuleComplete } from "@/lib/lms/progress"
import { quizCount } from "@/lib/lms/types"
import { createClient } from "@/utils/supabase/server"

import { pageMetadata } from "@/lib/seo/site"

export const metadata = pageMetadata({
  title: "Mi cuenta",
  description: "Tu sesión en CALMECAC.",
  path: "/cuenta",
  index: false,
})

export default function CuentaPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14">
      <Suspense fallback={<p className="text-ink-soft">Cargando tu cuenta…</p>}>
        <Cuenta />
      </Suspense>
    </section>
  )
}

async function Cuenta() {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()
  if (!data.user) {
    redirect("/ingresar")
  }

  return (
    <>
      <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">Sesión</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink">Mi cuenta</h1>
      <p className="mt-6 text-lg text-ink">
        Correo: <span className="font-semibold">{data.user.email}</span>
      </p>
      <p className="mt-3 max-w-xl text-base leading-7 text-ink-soft">
        Esta página solo se abre si Auth confirma tu sesión. Cerrar sesión borra la cookie en este navegador.
      </p>
      <CertificationProgress
        defaultName={certificateName(String(data.user.user_metadata?.certificado_nombre ?? "")) ?? ""}
      />
      <form action={logout} className="mt-8">
        <button
          type="submit"
          className="inline-flex rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber"
        >
          Cerrar sesión
        </button>
      </form>
    </>
  )
}

async function CertificationProgress({ defaultName }: { defaultName: string }) {
  const account = await loadAccountProgress()
  if (account.status !== "ready") return null

  const items = listCourses().flatMap((course) => {
    const progress = account.rows[course.slug]
    if (!progress) return []
    const modules = course.units.flatMap((unit) =>
      unit.modules.map((module) => ({
        unitSlug: unit.slug,
        moduleSlug: module.slug,
        quizCount: quizCount(module),
      })),
    )
    const done = modules.filter((module) =>
      isModuleComplete(progress, module.unitSlug, module.moduleSlug, module.quizCount),
    ).length
    const started =
      done > 0 ||
      Object.keys(progress.reading).length > 0 ||
      Object.keys(progress.quizzes).length > 0
    if (!started) return []
    const award = certificateAward(progress, certificateModules(course))
    return [{ slug: course.slug, title: course.title, done, total: modules.length, award }]
  })

  return (
    <div className="mt-10 border-t border-line pt-8">
      <h2 className="font-serif text-2xl text-ink">Certificaciones</h2>
      {items.length === 0 ? (
        <p className="mt-3 max-w-xl text-base leading-7 text-ink-soft">
          Cuando estudies con esta sesión, el avance de cada certificación se guarda en tu cuenta.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {items.map((item) => (
            <li key={item.slug} className="border border-line bg-paper px-4 py-3 text-sm text-ink">
              <span className="font-semibold">{item.title}</span>
              <span className="mt-1 block text-ink-soft">
                {item.done} de {item.total} módulos completos
              </span>
              {item.award.ready ? (
                <CertificateForm courseSlug={item.slug} defaultName={defaultName} />
              ) : null}
              {!item.award.ready && item.award.reason === "modules" ? (
                <p className="mt-3 text-sm leading-6 text-ink">
                  {item.award.remaining === 1
                    ? "El examen final está aprobado. Termina el módulo que falta para generar el certificado."
                    : `El examen final está aprobado. Termina los ${item.award.remaining} módulos que faltan para generar el certificado.`}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
