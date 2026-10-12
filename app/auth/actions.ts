"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { safeNextPath } from "@/lib/auth/next-path"
import { createClient } from "@/utils/supabase/server"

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

export async function logout() {
  const supabase = createClient(await cookies())
  await supabase.auth.signOut()
  redirect("/ingresar")
}
