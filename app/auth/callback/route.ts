import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { createClient } from "@/utils/supabase/server"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get("code")
  const back = url.searchParams.get("from") === "registro" ? "/registro" : "/ingresar"

  if (code) {
    const supabase = createClient(await cookies())
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(new URL("/cuenta", url.origin))
    }
  }

  return NextResponse.redirect(new URL(`${back}?error=google`, url.origin))
}
