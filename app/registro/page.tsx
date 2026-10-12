import { Suspense } from "react"

import { AuthScreen } from "@/components/auth/auth-screen"
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"
import { RegisterForm } from "@/components/auth/register-form"
import { safeNextPath } from "@/lib/auth/next-path"
import { pageMetadata } from "@/lib/seo/site"

export const metadata = pageMetadata({
  title: "Crear cuenta",
  description: "Crea tu cuenta de CALMECAC con un correo y una contraseña.",
  path: "/registro",
  index: false,
})

export default function RegistroPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>
}) {
  return (
    <Suspense
      fallback={
        <AuthScreen
          title="Crear cuenta"
          lede="Un correo y una contraseña."
          alternateHref="/ingresar"
          alternateLabel="Ya tengo cuenta"
        >
          <p className="text-sm text-ink-soft">Cargando…</p>
        </AuthScreen>
      }
    >
      <RegistroFormPage searchParams={searchParams} />
    </Suspense>
  )
}

async function RegistroFormPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>
}) {
  const { next: rawNext } = await searchParams
  const next = safeNextPath(rawNext)
  const entrar =
    next === "/cuenta" ? "/ingresar" : `/ingresar?next=${encodeURIComponent(next)}`

  return (
    <AuthScreen
      title="Crear cuenta"
      lede="Un correo y una contraseña."
      alternateHref={entrar}
      alternateLabel="Ya tengo cuenta"
    >
      <RedirectIfSignedIn next={next} />
      <RegisterForm next={next} />
    </AuthScreen>
  )
}
