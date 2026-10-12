export function Callout({
  title = "Para aplicar",
  children,
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <aside className="my-8 border-l-2 border-amber bg-paper-2 px-5 py-4">
      <p className="font-serif text-lg text-ink">{title}</p>
      <div className="mt-1 text-ink-soft [&_p]:my-2">{children}</div>
    </aside>
  )
}
