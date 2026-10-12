"use server"

import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"

import { safeNextPath } from "@/lib/auth/next-path"
import { createClient } from "@/utils/supabase/server"
import { authCookieOptions } from "@/utils/supabase/options"

const invalidCredentials = "Correo o contraseña incorrectos."

function readCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  return { email, password }
}

function credentialsLookValid(email: string, password: string) {
  return email.includes("@") && email.length <= 320 && password.length >= 8 && password.length <= 72
}

export async function login(_state: { error: string } | null, formData: FormData) {
  const { email, password } = readCredentials(formData)
  if (!credentialsLookValid(email, password)) {
    return { error: invalidCredentials }
  }

  const supabase = createClient(await cookies())
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return { error: invalidCredentials }
  }

  redirect(safeNextPath(String(formData.get("next") ?? "")))
}

export async function signup(_state: { error: string; notice: string } | null, formData: FormData) {
  const { email, password } = readCredentials(formData)
  if (!credentialsLookValid(email, password)) {
    return {
      error: "Usa un correo válido y una contraseña de 8 a 72 caracteres.",
      notice: "",
    }
  }

  const supabase = createClient(await cookies())
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error || !data.user) {
    return {
      error: "No se pudo crear la cuenta. Si ya existe, entra con tu contraseña.",
      notice: "",
    }
  }

  if (!data.session) {
    return {
      error: "",
      notice: "Revisa tu correo y confirma la cuenta antes de entrar.",
    }
  }

  redirect(safeNextPath(String(formData.get("next") ?? "")))
}

export async function signInWithGoogle(formData: FormData) {
  const from = String(formData.get("from") ?? "") === "registro" ? "registro" : "ingresar"
  const next = safeNextPath(String(formData.get("next") ?? ""))
  const back = new URL(from === "registro" ? "/registro" : "/ingresar", "http://calmecac.local")
  back.searchParams.set("error", "google")
  if (next !== "/cuenta") back.searchParams.set("next", next)
  const backPath = `${back.pathname}${back.search}`
  const origin = (await headers()).get("origin")
  if (!origin) {
    redirect(backPath)
  }

  const cookieStore = await cookies()
  if (next !== "/cuenta") {
    cookieStore.set("calmecac_next", next, {
      ...authCookieOptions,
      httpOnly: true,
      maxAge: 60 * 10,
    })
  }

  const supabase = createClient(cookieStore)
  const settingsResponse = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "" },
    cache: "no-store",
  })
  const settings = settingsResponse.ok ? await settingsResponse.json() : null
  if (!settings?.external?.google) {
    redirect(backPath)
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?from=${from}`,
      queryParams: { prompt: "select_account" },
    },
  })

  if (error || !data.url) {
    redirect(backPath)
  }

  redirect(data.url)
}

export async function logout() {
  const supabase = createClient(await cookies())
  await supabase.auth.signOut()
  redirect("/ingresar")
}
