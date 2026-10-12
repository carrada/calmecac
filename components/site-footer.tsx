import Image from "next/image"
import Link from "next/link"

const siteLinks = [
  { href: "/", label: "Inicio" },
  { href: "/cursos", label: "Cursos" },
  { href: "/membresia", label: "Membresía" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/como-estudiar", label: "Cómo estudiar" },
  { href: "/reglas-del-examen", label: "Reglas del examen" },
  { href: "/soporte", label: "Soporte" },
  { href: "/agradecimiento", label: "Agradecimiento" },
]

const legalLinks = [
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad" },
  { href: "/aviso-legal", label: "Aviso legal" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-teal-deep bg-teal-deep text-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 text-left">
        <Link href="/" aria-label="CALMECAC, inicio" className="inline-flex">
          <Image
            src="/brand/wordmark.png"
            alt=""
            width={900}
            height={184}
            className="h-8 w-auto"
          />
        </Link>
        <p className="mt-2 max-w-sm text-sm leading-6 text-paper">
          Certificaciones gratis y una membresía para la red, los eventos y
          la asesoría.
        </p>
        <div className="mt-10 grid max-w-xl grid-cols-1 gap-8 sm:grid-cols-2">
          <nav aria-label="Sitio">
            <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">
              Sitio
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Documentos">
            <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">
              Documentos
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-paper/20 px-5 py-8 text-center">
        <p className="text-sm text-paper">Sitio web creado y desarrollado por</p>
        <a
          href="https://chiiko.design"
          aria-label="Chiiko"
          className="mx-auto mt-1 inline-flex"
        >
          <img
            src="/brand/chiiko.svg"
            alt="Chiiko"
            width={326}
            height={128}
            className="h-6 w-auto"
          />
        </a>
      </div>
    </footer>
  )
}
