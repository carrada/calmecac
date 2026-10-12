"use client"

import Link from "next/link"
import { useLayoutEffect, useRef, useState } from "react"
import {
  FiArrowRight,
  FiBookOpen,
  FiCalendar,
  FiChevronDown,
  FiUsers,
} from "react-icons/fi"
import { AnimatePresence, motion } from "motion/react"

type Direction = "l" | "r" | null

export function ShiftingDropDown() {
  const [selected, setSelected] = useState<number | null>(null)
  const [dir, setDir] = useState<Direction>(null)

  const handleSetSelected = (val: number | null) => {
    if (typeof selected === "number" && typeof val === "number") {
      setDir(selected > val ? "r" : "l")
    } else if (val === null) {
      setDir(null)
    }

    setSelected(val)
  }

  return (
    <div
      onMouseLeave={() => handleSetSelected(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          handleSetSelected(null)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") handleSetSelected(null)
      }}
      className="relative flex h-fit max-w-full flex-wrap gap-1 sm:gap-2"
    >
      {TABS.map((t) => {
        return (
          <Tab
            key={t.id}
            selected={selected}
            handleSetSelected={handleSetSelected}
            tab={t.id}
          >
            {t.title}
          </Tab>
        )
      })}

      <AnimatePresence>
        {selected ? (
          <Content
            dir={dir}
            selected={selected}
            onNavigate={() => handleSetSelected(null)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function Tab({
  children,
  tab,
  handleSetSelected,
  selected,
}: {
  children: React.ReactNode
  tab: number
  handleSetSelected: (val: number | null) => void
  selected: number | null
}) {
  return (
    <button
      id={`shift-tab-${tab}`}
      type="button"
      aria-expanded={selected === tab}
      onMouseEnter={() => handleSetSelected(tab)}
      onFocus={() => handleSetSelected(tab)}
      onClick={() => {
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
        if (canHover) {
          handleSetSelected(tab)
          return
        }
        handleSetSelected(selected === tab ? null : tab)
      }}
      className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-sm transition-colors ${
        selected === tab ? "bg-paper text-teal" : "text-paper"
      }`}
    >
      <span>{children}</span>
      <FiChevronDown
        className={`transition-transform ${selected === tab ? "rotate-180" : ""}`}
      />
    </button>
  )
}

function Content({
  selected,
  dir,
  onNavigate,
}: {
  selected: number
  dir: Direction
  onNavigate: () => void
}) {
  return (
    <motion.div
      id="overlay-content"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="absolute top-[calc(100%+24px)] left-0 z-40 w-[min(24rem,calc(100vw-2.5rem))] rounded-lg border border-line bg-paper p-4 text-ink shadow-[6px_6px_0_0_var(--color-teal)]"
    >
      <Bridge />
      <Nub selected={selected} />

      {TABS.map((t) => {
        return (
          <div className="overflow-hidden" key={t.id} onClick={onNavigate}>
            {selected === t.id ? (
              <motion.div
                initial={{
                  opacity: 0,
                  x: dir === "l" ? 100 : dir === "r" ? -100 : 0,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <t.Component />
              </motion.div>
            ) : null}
          </div>
        )
      })}
    </motion.div>
  )
}

function Bridge() {
  return <div className="absolute -top-[24px] right-0 left-0 h-[24px]" />
}

function Nub({ selected }: { selected: number }) {
  const nubRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const hoveredTab = document.getElementById(`shift-tab-${selected}`)
    const overlayContent = document.getElementById("overlay-content")
    const nub = nubRef.current

    if (!hoveredTab || !overlayContent || !nub) return

    const tabRect = hoveredTab.getBoundingClientRect()
    const { left: contentLeft } = overlayContent.getBoundingClientRect()
    const tabCenter = tabRect.left + tabRect.width / 2 - contentLeft

    nub.style.left = `${tabCenter}px`
  }, [selected])

  return (
    <span
      ref={nubRef}
      style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%, 0% 100%)" }}
      className="absolute top-0 left-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-tl border border-line bg-paper transition-[left] duration-300 ease-in-out"
    />
  )
}

function Certificaciones() {
  return (
    <div>
      <div className="flex gap-4">
        <div>
          <h3 className="mb-2 text-sm font-medium">Cursos</h3>
          <Link href="/cursos/piensa-como-un-cfo" className="mb-1 block text-sm text-ink-soft hover:text-teal">
            Piensa como un CFO
          </Link>
          <Link href="/cursos" className="block text-sm text-ink-soft hover:text-teal">
            Catálogo
          </Link>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium">En el módulo</h3>
          <Link href="/#metodologia" className="mb-1 block text-sm text-ink-soft hover:text-teal">
            Lectura aplicada
          </Link>
          <Link href="/#metodologia" className="block text-sm text-ink-soft hover:text-teal">
            Examen de repaso
          </Link>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium">Credencial</h3>
          <Link href="/cursos/piensa-como-un-cfo" className="mb-1 block text-sm text-ink-soft hover:text-teal">
            Habilidad práctica
          </Link>
          <Link href="/cursos" className="block text-sm text-ink-soft hover:text-teal">
            Empieza esta semana
          </Link>
        </div>
      </div>

      <Link href="/cursos" className="mt-4 ml-auto flex w-fit items-center gap-1 text-sm font-semibold text-teal">
        <span>Explorar certificaciones</span>
        <FiArrowRight />
      </Link>
    </div>
  )
}

function Membresia() {
  return (
    <div className="grid grid-cols-3 gap-4 divide-x divide-line">
      <Link
        href="/cursos"
        className="flex w-full flex-col items-center justify-center py-2 text-ink-soft transition-colors hover:text-ink"
      >
        <FiBookOpen className="mb-2 text-xl text-teal" />
        <span className="text-xs">Low-ticket</span>
      </Link>
      <Link
        href="/#membresia"
        className="flex w-full flex-col items-center justify-center py-2 text-ink-soft transition-colors hover:text-ink"
      >
        <FiUsers className="mb-2 text-xl text-teal" />
        <span className="text-xs">Membresía</span>
      </Link>
      <Link
        href="/#cierre"
        className="flex w-full flex-col items-center justify-center py-2 text-ink-soft transition-colors hover:text-ink"
      >
        <FiCalendar className="mb-2 text-xl text-teal" />
        <span className="text-xs">Eventos</span>
      </Link>
    </div>
  )
}

function Metodologia() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <Link href="/#metodologia">
          <div className="mb-2 h-14 w-full rounded bg-teal" />
          <h4 className="mb-0.5 text-sm font-medium">Unidad y módulo</h4>
          <p className="text-xs text-ink-soft">
            Bloques cortos de lectura. Cada uno cubre una habilidad que puedes usar.
          </p>
        </Link>
        <Link href="/#membresia">
          <div className="mb-2 h-14 w-full rounded bg-amber" />
          <h4 className="mb-0.5 text-sm font-medium">Sala real</h4>
          <p className="text-xs text-ink-soft">
            La membresía te sienta en eventos presenciales de alto nivel.
          </p>
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        <Link href="/#quienes-somos" className="text-sm font-semibold text-ink-soft hover:text-teal">
          Quiénes somos
        </Link>
        <Link href="/#metodologia" className="flex w-fit items-center gap-1 text-sm font-semibold text-teal">
          <span>Ver el método</span>
          <FiArrowRight />
        </Link>
      </div>
    </div>
  )
}

const TABS = [
  { title: "Certificaciones", Component: Certificaciones },
  { title: "Membresía", Component: Membresia },
  { title: "Metodología", Component: Metodologia },
].map((tab, idx) => ({ ...tab, id: idx + 1 }))
