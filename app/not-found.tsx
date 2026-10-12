import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24">
      <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
        404
      </p>
      <h1 className="mt-4 font-serif text-4xl text-ink">Esa página no está en el temario.</h1>
      <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-teal">
        Volver al inicio
      </Link>
    </div>
  )
}
