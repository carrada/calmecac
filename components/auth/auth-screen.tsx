import Link from "next/link"

export function AuthScreen({
  title,
  lede,
  children,
  alternateHref,
  alternateLabel,
}: {
  title: string
  lede: string
  children: React.ReactNode
  alternateHref: string
  alternateLabel: string
}) {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-sm flex-col justify-center px-5 py-16">
      <p className="text-xs font-semibold tracking-[0.22em] text-teal uppercase">Cuenta</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink">{title}</h1>
      <p className="mt-3 text-base leading-7 text-ink-soft">{lede}</p>
      <div className="mt-10">{children}</div>
      <p className="mt-8 text-sm text-ink-soft">
        <Link href={alternateHref} className="font-semibold text-teal hover:underline">
          {alternateLabel}
        </Link>
      </p>
    </section>
  )
}
