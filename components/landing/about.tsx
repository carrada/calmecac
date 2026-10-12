const stages = [
  {
    number: "01",
    title: "Educación (E-learning)",
    text: "Ofrecemos cursos de alto nivel en educación financiera y tecnológica, acercando el conocimiento vital a estudiantes y jóvenes en situaciones rurales que históricamente no han tenido acceso a estas herramientas.",
  },
  {
    number: "02",
    title: "Profesionalización y Networking",
    text: "Creamos espacios de vanguardia como foros, podcasts, contenido digital dinámico, visitas guiadas y talleres técnicos. A través de nuestros eventos presenciales, los jóvenes pueden hacer networking, profesionalizar su CV y convertirse en referentes antes de graduarse.",
  },
  {
    number: "03",
    title: "Conexión Laboral",
    text: "Cerramos el ciclo ofreciendo una plataforma dedicada para que los empleadores puedan descubrir y contratar al talento joven que se ha formado y certificado en nuestro ecosistema.",
  },
]

const colors = [
  {
    name: "Teal",
    hex: "#008080",
    swatch: "bg-teal",
    text: "Representa la profundidad y la estabilidad institucional de nuestra red.",
  },
  {
    name: "Scarlet",
    hex: "#FF2400",
    swatch: "bg-scarlet",
    text: "Simboliza nuestra energía, la pasión y la herencia del conocimiento que buscamos transmitir.",
  },
  {
    name: "Amber",
    hex: "#FFBF00",
    swatch: "bg-amber",
    text: "Refleja la prosperidad, la luz y los puntos clave estratégicos para el futuro de nuestras comunidades.",
  },
]

export function About({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2"

  return (
    <section id="quienes-somos" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <Title className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
          Quiénes somos
        </Title>

        <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-ink-soft">
          <p>
            En <strong className="font-semibold text-ink">CALMECAC</strong>, tomamos
            nuestro nombre de las antiguas escuelas náhuatl de alta formación,
            adaptando su significado histórico para convertirnos en el espacio de
            preparación y liderazgo de las nuevas generaciones. Somos una empresa
            de impacto social dedicada a democratizar la educación financiera y
            tecnológica para las juventudes de México, con un enfoque especial en
            la inclusión de nuestras comunidades rurales e indígenas.
          </p>
          <p>
            Nacimos como la red donde estudiantes de las áreas
            Económico-Administrativas de la zona Metropolitana de México
            colaboran, aprenden y se posicionan como los próximos líderes del
            sector, construyendo hoy la carrera que queremos mañana. Sin embargo,
            nuestro proyecto ha evolucionado hacia un modelo integral que busca
            cerrar las brechas de desigualdad en los sectores más desprotegidos.
          </p>
        </div>

        <div className="mt-14">
          <h3 className="font-serif text-2xl text-ink sm:text-3xl">
            Nuestro Ecosistema Circular
          </h3>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink-soft">
            Nuestra plataforma opera a través de un modelo de negocio circular
            diseñado para acompañar a los jóvenes en cada etapa de su desarrollo:
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-3">
            {stages.map((stage) => (
              <li key={stage.number} className="border-t border-teal pt-5">
                <p className="font-serif text-2xl text-scarlet">{stage.number}</p>
                <h4 className="mt-3 text-lg font-semibold text-ink">{stage.title}</h4>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 max-w-3xl">
          <h3 className="font-serif text-2xl text-ink sm:text-3xl">
            Nuestro Compromiso Social
          </h3>
          <div className="mt-4 space-y-5 text-base leading-8 text-ink-soft">
            <p>
              Tenemos una misión clara: unir el talento universitario para crear
              proyectos de alto impacto que nos impulsen profesionalmente, pero
              llevando este impulso más allá de las ciudades. Nuestro objetivo es
              acercar la educación financiera a las comunidades indígenas y
              rurales, rompiendo barreras sistémicas y fomentando un verdadero
              desarrollo económico comunitario.
            </p>
            <p>
              Nuestra total transparencia y honestidad es lo que nos diferencia;
              aquí no existen intereses ocultos ni agendas externas. Esta
              convicción y nuestra herencia cultural se reflejan directamente en
              los colores que dan vida a nuestra identidad:
            </p>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {colors.map((color) => (
            <li key={color.hex} className="border border-line bg-paper p-5">
              <div className="flex items-center gap-3">
                <span className={`size-8 shrink-0 ${color.swatch}`} aria-hidden />
                <p className="font-semibold text-ink">
                  {color.name}{" "}
                  <span className="font-normal text-ink-soft">({color.hex})</span>
                </p>
              </div>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{color.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-3xl text-base leading-8 text-ink-soft">
          En CALMECAC, sabemos que si crecemos como comunidad, tu perfil
          profesional crece con nosotros. Estamos aquí para transformar el
          potencial de la juventud mexicana en verdadera autoridad profesional,
          convirtiéndonos en el referente obligado para el sector público y
          privado de México.
        </p>
      </div>
    </section>
  )
}
