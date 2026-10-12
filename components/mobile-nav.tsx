"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

import { catalogCourses } from "@/lib/lms/catalog"

const links = [
  { href: "/membresia", label: "Membresía" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/como-estudiar", label: "Cómo estudiar" },
  { href: "/reglas-del-examen", label: "Reglas del examen" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/soporte", label: "Soporte" },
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
              className="absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-paper px-5 py-2 text-ink"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p id={titleId} className="sr-only">
                Menú
              </p>
              <nav aria-label="Secciones">
                <p className="pt-3 text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                  Cursos
                </p>
                <ul>
                  {catalogCourses.map((course) => (
                    <li key={course.slug}>
                      <Link
                        href={`/cursos/${course.slug}`}
                        className="block py-3.5 text-base text-ink"
                        onClick={() => setOpen(false)}
                      >
                        {course.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="border-t border-line">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block py-3.5 text-base text-ink"
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex gap-5 border-t border-line py-4 text-sm font-semibold">
                <Link href="/ingresar" className="text-teal" onClick={() => setOpen(false)}>
                  Entrar
                </Link>
                <Link href="/registro" className="text-ink" onClick={() => setOpen(false)}>
                  Crear cuenta
                </Link>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
