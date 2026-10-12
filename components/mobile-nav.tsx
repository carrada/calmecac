"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

const groups = [
  {
    title: "Certificaciones",
    links: [
      { href: "/cursos/piensa-como-un-cfo", label: "Piensa como un CFO" },
      { href: "/cursos", label: "Catálogo" },
    ],
  },
  {
    title: "Membresía",
    links: [
      { href: "/cursos", label: "Low-ticket" },
      { href: "/#membresia", label: "Membresía" },
      { href: "/#cierre", label: "Eventos" },
    ],
  },
  {
    title: "Metodología",
    links: [
      { href: "/#metodologia", label: "Cómo se estudia" },
      { href: "/#quienes-somos", label: "Quiénes somos" },
    ],
  },
]

export function MobileNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [path, setPath] = useState(pathname)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  if (path !== pathname) {
    setPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const nodes = panelRef.current.querySelectorAll<HTMLElement>("a, button")
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    panelRef.current?.querySelector<HTMLElement>("a")?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-40 inline-flex size-11 items-center justify-center rounded-full text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
      >
        <span className="relative block h-3.5 w-5" aria-hidden>
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current transition-transform ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute top-1.5 left-0 h-0.5 w-5 bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current transition-transform ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              aria-hidden
              className="fixed inset-0 z-20 bg-ink/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="menu-movil"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-paper px-5 py-5 text-ink shadow-[0_16px_40px_rgb(16_33_32/0.18)]"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <p id={titleId} className="sr-only">
                Menú
              </p>
              <nav aria-label="Secciones" className="space-y-6">
                {groups.map((group) => (
                  <div key={group.title}>
                    <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
                      {group.title}
                    </p>
                    <ul className="mt-2">
                      {group.links.map((link) => (
                        <li key={link.href + link.label} className="border-b border-line">
                          <Link
                            href={link.href}
                            className="block py-3 text-base font-medium text-ink"
                            onClick={() => setOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <div className="mt-6 flex gap-4 border-t border-line pt-4 text-sm font-semibold">
                <Link href="/ingresar" className="text-teal" onClick={() => setOpen(false)}>
                  Entrar
                </Link>
                <Link href="/registro" className="text-ink" onClick={() => setOpen(false)}>
                  Crear cuenta
                </Link>
                <Link href="/cuenta" className="text-ink" onClick={() => setOpen(false)}>
                  Mi cuenta
                </Link>
              </div>
              <Link
                href="/cursos"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                Explorar certificaciones
              </Link>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
