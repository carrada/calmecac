import { Suspense } from "react"

import { AuthNotice } from "@/components/auth/auth-notice"
import { AuthScreen } from "@/components/auth/auth-screen"
import { GoogleButton } from "@/components/auth/google-button"
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"
import { RegisterForm } from "@/components/auth/register-form"
import { safeNextPath } from "@/lib/auth/next-path"

export const metadata = {
  title: "Crear cuenta",
  description: "Crea tu cuenta de CALMECAC.",
}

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
          lede="Un correo y una contraseña, o continúa con Google."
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
      lede="Un correo y una contraseña, o continúa con Google."
      alternateHref={entrar}
      alternateLabel="Ya tengo cuenta"
    >
      <RedirectIfSignedIn next={next} />
      <AuthNotice searchParams={searchParams} />
      <GoogleButton from="registro" next={next} />
      <p className="my-6 text-center text-xs tracking-[0.18em] text-ink-soft uppercase">o</p>
      <RegisterForm next={next} />
    </AuthScreen>
  )
}
