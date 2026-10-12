import Link from "next/link"

const base =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"

const tones = {
  clay: "bg-scarlet text-ink hover:bg-amber focus-visible:outline-scarlet",
  paper: "bg-amber text-ink hover:bg-paper focus-visible:outline-amber",
  ghost:
    "border border-teal bg-transparent text-teal hover:bg-teal hover:text-paper focus-visible:outline-teal",
}

export function PrimaryLink({
  href,
  children,
  tone = "clay",
}: {
  href: string
  children: React.ReactNode
  tone?: keyof typeof tones
}) {
  return (
    <Link href={href} className={`${base} ${tones[tone]}`}>
      {children}
    </Link>
  )
}
