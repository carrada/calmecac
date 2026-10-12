import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { safeNextPath } from "@/lib/auth/next-path"
import { createClient } from "@/utils/supabase/server"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get("code")
  const back = url.searchParams.get("from") === "registro" ? "/registro" : "/ingresar"
  const cookieStore = await cookies()
  const next = safeNextPath(cookieStore.get("calmecac_next")?.value)

  if (code) {
    const supabase = createClient(cookieStore)
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const response = NextResponse.redirect(new URL(next, url.origin))
      response.cookies.set("calmecac_next", "", { path: "/", maxAge: 0 })
      return response
    }
  }

  const fail = new URL(back, url.origin)
  fail.searchParams.set("error", "google")
  if (next !== "/cuenta") fail.searchParams.set("next", next)
  const response = NextResponse.redirect(fail)
  response.cookies.set("calmecac_next", "", { path: "/", maxAge: 0 })
  return response
}
