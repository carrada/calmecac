import { Suspense } from "react"

import { AuthNotice } from "@/components/auth/auth-notice"
import { AuthScreen } from "@/components/auth/auth-screen"
import { GoogleButton } from "@/components/auth/google-button"
import { LoginForm } from "@/components/auth/login-form"
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"

export const metadata = {
  title: "Entrar",
  description: "Entra a tu cuenta de CALMECAC.",
}

export default function IngresarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  return (
    <AuthScreen
      title="Entrar"
      lede="Usa tu correo o continúa con Google."
      alternateHref="/registro"
      alternateLabel="Crear cuenta"
    >
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
        <AuthNotice searchParams={searchParams} />
      </Suspense>
      <GoogleButton from="ingresar" />
      <p className="my-6 text-center text-xs tracking-[0.18em] text-ink-soft uppercase">o</p>
      <LoginForm />
    </AuthScreen>
  )
}
