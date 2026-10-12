import { Suspense } from "react"

import { AuthNotice } from "@/components/auth/auth-notice"
import { AuthScreen } from "@/components/auth/auth-screen"
import { GoogleButton } from "@/components/auth/google-button"
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"
import { RegisterForm } from "@/components/auth/register-form"

export const metadata = {
  title: "Crear cuenta",
  description: "Crea tu cuenta de CALMECAC.",
}

export default function RegistroPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  return (
    <AuthScreen
      title="Crear cuenta"
      lede="Un correo y una contraseña, o continúa con Google."
      alternateHref="/ingresar"
      alternateLabel="Ya tengo cuenta"
    >
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
        <AuthNotice searchParams={searchParams} />
      </Suspense>
      <GoogleButton from="registro" />
      <p className="my-6 text-center text-xs tracking-[0.18em] text-ink-soft uppercase">o</p>
      <RegisterForm />
    </AuthScreen>
  )
}
