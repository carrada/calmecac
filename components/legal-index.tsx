export function LegalIndex({
  items,
}: {
  items: Array<{ href: string; label: string }>
}) {
  return (
    <nav className="legal-index" aria-label="Contenido del documento">
      <p className="legal-kicker text-xs font-semibold tracking-[0.18em] text-teal uppercase">
        Contenido
      </p>
      <ol>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
