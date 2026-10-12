import { Suspense } from "react"

import { AuthNotice } from "@/components/auth/auth-notice"
import { AuthScreen } from "@/components/auth/auth-screen"
import { GoogleButton } from "@/components/auth/google-button"
import { LoginForm } from "@/components/auth/login-form"
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"
import { safeNextPath } from "@/lib/auth/next-path"

export const metadata = {
  title: "Entrar",
  description: "Entra a tu cuenta de CALMECAC.",
}

export default function IngresarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>
}) {
  return (
    <Suspense
      fallback={
        <AuthScreen
          title="Entrar"
          lede="Usa tu correo o continúa con Google."
          alternateHref="/registro"
          alternateLabel="Crear cuenta"
        >
          <p className="text-sm text-ink-soft">Cargando…</p>
        </AuthScreen>
      }
    >
      <IngresarForm searchParams={searchParams} />
    </Suspense>
  )
}

async function IngresarForm({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>
}) {
  const { next: rawNext } = await searchParams
  const next = safeNextPath(rawNext)
  const registro =
    next === "/cuenta" ? "/registro" : `/registro?next=${encodeURIComponent(next)}`

  return (
    <AuthScreen
      title="Entrar"
      lede="Usa tu correo o continúa con Google."
      alternateHref={registro}
      alternateLabel="Crear cuenta"
    >
      <RedirectIfSignedIn next={next} />
      <AuthNotice searchParams={searchParams} />
      <GoogleButton from="ingresar" next={next} />
      <p className="my-6 text-center text-xs tracking-[0.18em] text-ink-soft uppercase">o</p>
      <LoginForm next={next} />
    </AuthScreen>
  )
}
