import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-teal-deep bg-teal-deep text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-serif text-lg tracking-[0.04em] text-paper">CALMECAC</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-paper">
            Certificaciones prácticas para estudiantes y egresados del área
            económico-administrativa.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper">
          <Link href="/" className="hover:underline">
            Inicio
          </Link>
          <Link href="/cursos" className="hover:underline">
            Certificaciones
          </Link>
          <Link href="/#membresia" className="hover:underline">
            Membresía
          </Link>
          <Link href="/#quienes-somos" className="hover:underline">
            Quiénes somos
          </Link>
          <Link href="/aviso-de-privacidad" className="hover:underline">
            Aviso de privacidad
          </Link>
          <Link href="/aviso-legal" className="hover:underline">
            Aviso legal
          </Link>
        </nav>
      </div>
    </footer>
  )
}
