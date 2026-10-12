import Link from "next/link"

import { PrimaryLink } from "@/components/primary-link"

const membership = [
  "Certificaciones gratuitas",
  "Acceso a la red oficial CALMECAC",
  "Eventos de networking exclusivos para estudiantes",
  "Cursos y talleres presenciales exclusivos",
  "Visitas guiadas a recintos y universidades",
  "Networking de primer nivel",
  "Asesoría personal 1:1 para mejorar tu marca personal",
  "Invitación exclusiva a formar parte del equipo interno de CALMECAC",
  "Preferencia de lugar en convocatorias y en eventos exclusivos",
  "Soporte de lunes a domingo, de 7:00 a. m. a 11:00 p. m.",
]

export function MembershipOffer({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h3"

  return (
    <article
      id="membresia"
      className="flex scroll-mt-28 flex-col bg-teal-deep p-7 text-paper sm:p-8"
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">
        Una membresía
      </p>
      <Title className="mt-3 font-serif text-3xl">
        La red, los eventos y la asesoría
      </Title>
      <p id="precio" className="mt-4 scroll-mt-28 text-2xl leading-tight text-paper">
        $50.00 MXN el primer mes
        <span className="mt-1 block text-base text-paper">$350.00 MXN el segundo</span>
      </p>
      <p className="mt-3 text-sm font-semibold text-amber">
        Promoción válida hasta el 31 de diciembre de 2026
      </p>
      <ul className="mt-6 grid gap-3 text-sm leading-6 sm:grid-cols-2">
        {membership.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 bg-amber" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm leading-6 text-paper">
        <Link
          href="/aviso-legal#precios"
          className="font-semibold text-amber hover:underline"
        >
          Cancelación y políticas de uso
        </Link>
      </p>
      <div className="mt-8">
        <PrimaryLink href="/registro" tone="paper">
          Quiero la membresía
        </PrimaryLink>
      </div>
    </article>
  )
}
