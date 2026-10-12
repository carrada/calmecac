import { Suspense } from "react"

import { AuthScreen } from "@/components/auth/auth-screen"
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
          lede="Usa tu correo y tu contraseña."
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
      lede="Usa tu correo y tu contraseña."
      alternateHref={registro}
      alternateLabel="Crear cuenta"
    >
      <RedirectIfSignedIn next={next} />
      <LoginForm next={next} />
    </AuthScreen>
  )
}
