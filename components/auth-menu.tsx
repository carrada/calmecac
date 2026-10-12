import { cookies } from "next/headers"
import Link from "next/link"
import { Suspense } from "react"

import { logout } from "@/app/auth/actions"
import { createClient } from "@/utils/supabase/server"

export function AuthMenu() {
  return (
    <Suspense fallback={<EnterLink />}>
      <AuthMenuState />
    </Suspense>
  )
}

function EnterLink() {
  return (
    <Link href="/ingresar" className="text-sm font-semibold text-paper hover:underline">
      Entrar
    </Link>
  )
}

async function AuthMenuState() {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    return <EnterLink />
  }

  return (
    <div className="flex items-center gap-3">
      <Link href="/cuenta" className="text-sm font-semibold text-paper hover:underline">
        <span className="sm:hidden">Cuenta</span>
        <span className="hidden max-w-36 truncate sm:inline">{data.user.email}</span>
      </Link>
      <form action={logout}>
        <button type="submit" className="text-sm font-semibold text-paper hover:underline">
          Salir
        </button>
      </form>
    </div>
  )
}
