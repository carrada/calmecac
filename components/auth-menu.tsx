import { cookies } from "next/headers"
import Link from "next/link"
import { Suspense } from "react"

import { logout } from "@/app/auth/actions"
import { createClient } from "@/utils/supabase/server"

const coursesLinkClass =
  "hidden items-center justify-center whitespace-nowrap rounded-full bg-scarlet px-4 py-2 text-sm font-semibold text-ink hover:bg-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scarlet lg:inline-flex"

export function AuthMenu() {
  return (
    <Suspense fallback={<SignedOut />}>
      <AuthMenuState />
    </Suspense>
  )
}

function SignedOut() {
  return (
    <>
      <Link href="/ingresar" className="text-sm font-semibold text-paper hover:underline">
        Entrar
      </Link>
      <Link href="/cursos" className={coursesLinkClass}>
        Certificaciones gratis
      </Link>
    </>
  )
}

async function AuthMenuState() {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()

  if (!data.user) return <SignedOut />

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/cuenta"
        aria-label="Cuenta"
        className="inline-flex size-9 items-center justify-center rounded-full text-paper hover:bg-teal-deep md:hidden"
      >
        <AccountIcon />
      </Link>
      <Link
        href="/cuenta"
        className="hidden max-w-36 truncate text-sm font-semibold text-paper hover:underline md:inline"
      >
        {data.user.email}
      </Link>
      <form action={logout} className="hidden md:block">
        <button type="submit" className="text-sm font-semibold text-paper hover:underline">
          Salir
        </button>
      </form>
    </div>
  )
}

function AccountIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5.5 19.25c1.2-2.4 3.55-3.5 6.5-3.5s5.3 1.1 6.5 3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}
