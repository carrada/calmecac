import Image from "next/image"
import Link from "next/link"

import { AuthMenu } from "@/components/auth-menu"
import { MobileNav } from "@/components/mobile-nav"
import { ShiftingDropDown } from "@/components/shifting-dropdown"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-teal-deep bg-teal text-paper">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:py-3">
        <Link
          href="/"
          aria-label="CALMECAC, inicio"
          className="relative z-40 inline-flex items-center justify-self-start"
        >
          <Image
            src="/brand/wordmark.png"
            alt=""
            width={900}
            height={184}
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>
        <nav className="hidden justify-self-center md:block">
          <ShiftingDropDown />
        </nav>
        <div className="flex items-center justify-self-end gap-3">
          <AuthMenu />
          <Link
            href="/cursos"
            className="hidden items-center justify-center rounded-full bg-scarlet px-4 py-2 text-sm font-semibold text-ink hover:bg-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scarlet md:inline-flex"
          >
            Explorar certificaciones
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
