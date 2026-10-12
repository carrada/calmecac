import type { Metadata } from "next"
import Link from "next/link"

import { LegalIndex } from "@/components/legal-index"
import { legalEntity } from "@/lib/legal"
import { pageMetadata } from "@/lib/seo/site"

export const metadata: Metadata = pageMetadata({
  title: "Aviso legal",
  description:
    "Términos de CALMECAC sobre el sitio, cursos, certificaciones privadas, membresía, eventos y networking. La certificación no es un título oficial.",
  path: "/aviso-legal",
})

export default function LegalNoticePage() {
  const { brand, legalName, address, legalEmail, updatedAt } = legalEntity

  return (
    <article className="legal mx-auto max-w-3xl px-5 py-14">
      <p className="legal-kicker text-xs font-semibold tracking-[0.2em] text-teal uppercase">
        Términos integrales
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Aviso legal
      </h1>
      <p>
        Última actualización: {updatedAt}. Este aviso legal regula el acceso y
        el uso de la plataforma {brand}, operada por {legalName}. El domicilio
        del Responsable es {address}. El aviso cubre todos sus contenidos,
        productos y actividades. Al
        entrar al sitio, crear una cuenta, abrir un módulo, contestar un examen,
        obtener o exhibir una certificación, contratar una membresía, pagar,
        registrarse a un evento, usar un pase o facilitar el acceso a un
        invitado, la persona usuaria acepta este aviso y el{" "}
        <Link href="/aviso-de-privacidad" className="text-teal underline-offset-4 hover:underline">
          aviso de privacidad
        </Link>
        . Si no los acepta, debe abstenerse de usar la plataforma.
      </p>
      <LegalIndex
        items={[
          { href: "#objeto", label: "Objeto y carácter del servicio" },
          { href: "#caracter-oficial", label: "Ausencia de carácter oficial" },
          { href: "#cursos", label: "Cursos, módulos, lecturas y exámenes" },
          { href: "#certificacion", label: "Certificación, empleo e ingreso" },
          { href: "#asesoria", label: "Exclusión de asesoría profesional" },
          { href: "#membresia", label: "Membresía" },
          { href: "#precios", label: "Precios y pagos" },
          { href: "#eventos", label: "Eventos, cupo y pases" },
          { href: "#networking", label: "Networking" },
          { href: "#cuentas", label: "Cuentas y usos prohibidos" },
          { href: "#propiedad", label: "Propiedad intelectual" },
          { href: "#disponibilidad", label: "Disponibilidad técnica" },
          { href: "#enlaces", label: "Enlaces y terceros" },
          { href: "#exencion", label: "Exención de responsabilidad" },
          { href: "#indemnizacion", label: "Indemnización" },
          { href: "#vigencia", label: "Vigencia, cambios y cesión" },
          { href: "#divisibilidad", label: "Divisibilidad e integridad" },
          { href: "#ley", label: "Ley aplicable y jurisdicción" },
          { href: "#contacto", label: "Contacto" },
          { href: "#autoria", label: "Autoría y reproducción" },
          { href: "#examenes", label: "Exámenes e inteligencia artificial" },
        ]}
      />

      <h2 id="objeto">1. Objeto y carácter del servicio</h2>
      <p>
        {brand} es una iniciativa educativa de carácter privado, orientada a
        habilidades prácticas del área económico-administrativa y, cuando así se
        ofrezca, a actividades de networking. Todo lo que {brand} pone a
        disposición —textos, módulos, unidades, exámenes, ejemplos, marcas,
        eventos, membresías y certificaciones— se ofrece como está y según
        disponibilidad. Nada en la plataforma constituye una oferta pública de
        título, de cédula, de empleo, de inversión, de representación ni de
        resultado económico.
      </p>
      <p>
        Los ejemplos de sedes, incluidos los que mencionan recintos de alto
        nivel o la Cámara de Diputados, ilustran el tipo de espacio al que la
        membresía puede aspirar. No son una promesa de fecha, de sede, de
        ponente, de cupo ni de que una institución pública organice, patrocine o
        avale el evento.
      </p>

      <h2 id="caracter-oficial">2. Ausencia de carácter oficial, académico y profesional</h2>
      <p>
        Salvo que un documento firmado por {brand} diga lo contrario de manera
        expresa y específica, los cursos y las certificaciones:
      </p>
      <ul>
        <li>
          son credenciales privadas de habilidad, emitidas solo por {brand};
        </li>
        <li>
          no son título, diploma, grado, especialidad, maestría ni doctorado;
        </li>
        <li>
          no cuentan con reconocimiento de validez oficial de estudios, RVOE ni
          aval de la Secretaría de Educación Pública, de una universidad o de un
          colegio de profesionistas, por el solo hecho de aparecer en el sitio;
        </li>
        <li>
          no sustituyen la cédula profesional, la licencia, la firma de un
          perito ni cualquier habilitación que una ley reserve a una profesión;
        </li>
        <li>
          no autorizan a prestar servicios reservados, a dictaminar, a auditar,
          a representar contribuyentes ni a ostentarse como contador, abogado,
          actuario, financiero certificado u otra figura regulada.
        </li>
      </ul>
      <p>
        Corresponde a cada persona usuaria verificar, antes de usar la
        certificación frente a un empleador, un cliente o una autoridad, qué
        valor le da ese tercero. {brand} no está obligada a conseguir ese
        reconocimiento ni a modificar el certificado para que un tercero lo
        acepte.
      </p>

      <h2 id="cursos">3. Cursos, módulos, lecturas y exámenes</h2>
      <p>
        Los contenidos son material formativo general. Pueden simplificar,
        omitir excepciones, quedar desactualizados o contener errores de
        redacción, de cálculo, de criterio normativo o de ejemplo. Las normas
        fiscales, contables, financieras, laborales y societarias cambian. La
        persona usuaria debe contrastar cualquier decisión con la norma vigente
        y, cuando el asunto lo amerite, con un profesional habilitado.
      </p>
      <p>
        Los exámenes de repaso son ejercicios de comprobación interna. No son
        evaluación oficial, no tienen valor ante autoridades educativas y pueden
        modificarse, retirarse o recalificarse. El umbral de aprobación, el
        número de intentos y el registro del avance pueden cambiar. El progreso
        guardado en el navegador puede perderse. {brand} no está obligada a
        restaurar puntajes, a conceder un intento adicional ni a emitir
        certificado cuando el registro técnico no exista o sea inconsistente.
      </p>
      <p>
        {brand} puede corregir, reordenar, sustituir o eliminar unidades y
        módulos, incluso de un curso ya iniciado, para mantener la utilidad
        pedagógica. Esa actualización no da derecho a reembolso ni a conservar
        la versión anterior.
      </p>

      <h2 id="certificacion">4. La certificación no garantiza empleo, ingreso ni pericia</h2>
      <p>
        En la máxima medida permitida por la ley, {brand} no garantiza, y la
        persona usuaria reconoce que no adquiere derecho a: un puesto de
        trabajo, una entrevista, un aumento, un cliente, un contrato, un
        crédito, una inversión exitosa, un ahorro fiscal, una utilidad, un
        ascenso, la admisión a un posgrado, ni la preferencia de empleador
        alguno. El mercado laboral y el ejercicio profesional dependen de
        factores ajenos a la plataforma, entre ellos la experiencia, la
        regulación aplicable y la decisión de terceros.
      </p>
      <p>
        Superar un examen acredita, únicamente frente a {brand} y conforme a
        sus reglas internas del momento, que se alcanzaron las respuestas
        previstas en ese ejercicio. No acredita competencia real, actualización
        permanente ni ausencia de error en el desempeño posterior de la persona.
      </p>

      <h2 id="asesoria">5. Exclusión de asesoría profesional</h2>
      <p>
        Nada de lo publicado, dicho en un módulo, mostrado en un caso o
        comentado en un evento es asesoría financiera, contable, fiscal, legal,
        laboral, de inversión, de seguros o de negocios para un caso concreto.
        Los ejemplos, incluido cualquier curso del tipo «Piensa como un CFO» u
        otro nombre semejante, son didácticos. Las decisiones de invertir,
        endeudarse, facturar, declarar, contratar, despedir, asociarse o citar
        cifras son de la exclusiva responsabilidad de quien las toma. {brand},
        sus instructores y sus invitados no asumen un encargo profesional por
        el hecho de impartir o de asistir.
      </p>

      <h2 id="membresia">6. Membresía</h2>
      <p>
        Las certificaciones publicadas no requieren membresía ni cuota. La
        membresía es una licencia personal, temporal, revocable y no
        transferible de acceso a los beneficios que {brand} describa en ese
        momento, entre ellos la red, los eventos, las visitas y la asesoría.
        El catálogo puede crecer o reducirse. Un beneficio incluido hoy puede
        salir, cambiar de condiciones o archivarse. La membresía no es una
        renta vitalicia, no es un título de propiedad sobre los contenidos y
        no obliga a {brand} a mantener un número mínimo de cursos, de eventos
        o de sedes.
      </p>
      <p>
        {brand} puede negar, suspender o dar por terminada la membresía ante
        falta de pago, uso compartido de la cuenta, copia de materiales,
        conducta que afecte a otras personas, o cualquier incumplimiento de este
        aviso. En esos casos, la extinción del acceso no genera, por sí sola,
        indemnización por cursos no consumidos, eventos no atendidos o contactos
        no obtenidos.
      </p>

      <h2 id="precios">7. Precios, pagos y cancelación</h2>
      <p>
        Las certificaciones publicadas en el sitio no tienen cuota. La membresía
        es una sola. Durante la promoción vigente hasta el 31 de diciembre de
        2026, cuesta $50.00 MXN (cincuenta pesos mexicanos 00/100 M.N.) el
        primer mes y $350.00 MXN (trescientos cincuenta pesos mexicanos 00/100
        M.N.) el segundo. Después de
        esa fecha, el precio publicado puede ser otro para quien se inscriba
        entonces. El pago, una vez procesado, corresponde a una licencia de
        acceso y no a un resultado. Salvo derecho irrenunciable de consumo que
        resulte aplicable a una operación concreta, la cuota de la membresía no
        es reembolsable por inconformidad pedagógica, por no haber aprobado, por
        no haber abierto los módulos, por no haber asistido a un evento, por
        cambio de situación personal o por expectativa distinta sobre la red.
      </p>
      <p>
        Los cargos se entienden autorizados por quien usa el medio de pago.{" "}
        {brand} puede apoyarse en un procesador externo y no responde por
        rechazos, contracargos, comisiones bancarias ni indisponibilidad de ese
        tercero, fuera de acreditar o revertir lo que el procesador le confirme.
      </p>

      <h2 id="eventos">8. Eventos presenciales, cupo y pases</h2>
      <p>
        Los eventos tienen cupo finito. El registro no se perfecciona sino
        cuando {brand} lo confirma. {brand} puede modificar fecha, horario,
        sede, programa, ponentes y condiciones de acceso; puede posponer o
        cancelar un evento por cupo, seguridad, disponibilidad del recinto,
        caso fortuito o conveniencia organizativa. La medida ordinaria, cuando
        proceda, será reprogramar o, si no hubiera sesión sustituta razonable,
        dejar sin efecto ese acceso. No hay obligación de cubrir vuelos, hospedaje,
        viáticos, lucro cesante ni gastos que la persona haya hecho por su
        cuenta para asistir.
      </p>
      <p>
        La asistencia es voluntaria. Quien acude asume los riesgos ordinarios de
        un evento en un inmueble ajeno: traslados, aglomeraciones, objetos
        personales, alimentos de terceros y decisiones del recinto. En la máxima
        medida permitida por la ley, {brand} no responde por lesiones, robos,
        retrasos o disputas entre asistentes, ni por lo que una sede, un
        ponente invitado o un patrocinador haga fuera de las instrucciones
        expresas del organizador.
      </p>
      <p>
        El pase para un invitado, cuando exista, es limitado, personal e
        intransferible por segunda vez. Quien invita responde de la conducta y
        de los datos de su invitado. {brand} puede negar la entrada al titular
        o al invitado, sin expresión de causa, cuando lo exija el cupo, el
        recinto o la seguridad. Las opiniones vertidas en un evento son de quien
        las emite.
      </p>

      <h2 id="networking">9. Networking</h2>
      <p>
        Las actividades de networking facilitan un espacio de encuentro. No
        obligan a {brand} a presentar a persona determinada, a lograr una
        reunión, un negocio, un empleo o una amistad, ni a supervisar lo que los
        asistentes acuerden después. Cualquier trato entre asistentes es ajeno
        a {brand}, que no es parte, agente, comisionista ni garante de ese
        trato.
      </p>

      <h2 id="cuentas">10. Cuentas, conducta y usos prohibidos</h2>
      <p>La persona usuaria se obliga a:</p>
      <ul>
        <li>aportar datos veraces y a mantenerlos actualizados;</li>
        <li>no compartir su cuenta ni sus materiales de pago;</li>
        <li>
          no copiar, grabar, revender, sublicenciar ni publicar los contenidos,
          exámenes o certificados, salvo el uso personal y la exhibición lícita
          de su propia constancia;
        </li>
        <li>
          no usar la plataforma para suplantar, hostigar, enviar spam, vulnerar
          sistemas o cargar material ilícito;
        </li>
        <li>
          no presentar como propios, ante un tercero, resultados de examen que
          no correspondan a su desempeño, ni alterar constancias.
        </li>
      </ul>
      <p>
        {brand} puede retirar contenidos de usuarios, suspender accesos y
        revocar certificaciones si estima, de buena fe, que hubo incumplimiento,
        suplantación o uso engañoso de la marca. Esa decisión puede tomarse sin
        previa audiencia cuando esté en riesgo la plataforma, otras personas o
        la reputación del certificado, sin perjuicio de los recursos legales que
        en su caso procedan.
      </p>

      <h2 id="propiedad">11. Propiedad intelectual</h2>
      <p>
        Los textos, la estructura de cursos, los reactivos, el diseño, las
        marcas, el nombre {brand} y los materiales audiovisuales son del
        Responsable o de sus licenciantes. La inscripción concede una licencia
        limitada, no exclusiva, intransferible y revocable para consultar los
        contenidos contratados, en línea y para fines personales de estudio.
        Queda prohibida la ingeniería inversa de la plataforma, la extracción
        masiva y el uso de los materiales para entrenar modelos o para crear
        productos competidores.
      </p>
      <p>
        Quien envíe un testimonio, una pregunta o un comentario otorga a{" "}
        {brand} una licencia gratuita, mundial y por el tiempo que el material
        siga siendo útil, para reproducirlo en el sitio y en comunicaciones de
        la marca, con o sin el nombre, pudiendo editarlo por claridad. Esa
        licencia no obliga a publicarlo.
      </p>

      <h2 id="disponibilidad">12. Disponibilidad técnica</h2>
      <p>
        El sitio puede interrumpirse por mantenimiento, fallas, actualizaciones
        o causas de terceros. {brand} no garantiza disponibilidad continua, ni
        que el servicio esté libre de errores, virus o incompatibilidades con
        el equipo de la persona usuaria. En la máxima medida permitida por la
        ley, no hay responsabilidad por lucro cesante, pérdida de datos de
        progreso, costo de sustitución o daño derivado de no poder entrar a un
        módulo en un momento dado.
      </p>

      <h2 id="enlaces">13. Enlaces y terceros</h2>
      <p>
        Los enlaces a sitios, herramientas de pago, recintos o redes de terceros
        se ofrecen por conveniencia. {brand} no controla ni avala esos destinos
        y no responde de sus contenidos, de sus avisos de privacidad ni de sus
        prácticas. El acceso es por cuenta y riesgo de quien sigue el enlace.
      </p>

      <h2 id="exencion">14. Exención general de responsabilidad</h2>
      <p>
        En la máxima medida permitida por la legislación aplicable, {legalName},
        la marca {brand}, sus socios, administradores, instructores, empleados,
        encargados y licenciantes quedan exentos de responsabilidad por daños y
        perjuicios, directos o indirectos, previstos o imprevistos, patrimoniales
        o morales, incluidos de forma enunciativa:
      </p>
      <ul>
        <li>
          decisiones de negocio, de inversión, de crédito, fiscales, contables,
          laborales o legales tomadas con apoyo en un curso, un examen, una
          certificación o un evento;
        </li>
        <li>
          pérdida de una oportunidad de empleo, de un cliente, de una utilidad,
          de un ahorro o de una reputación;
        </li>
        <li>
          errores, omisiones, desactualización o interpretación de los
          contenidos;
        </li>
        <li>
          negativa, retraso, suspensión o revocación de una certificación o de
          una membresía;
        </li>
        <li>
          cancelación, cambio o cupo de un evento, y hechos ocurridos en el
          traslado o en la sede;
        </li>
        <li>
          actos de otros asistentes, invitados, ponentes o recintos;
        </li>
        <li>
          fallas de pago, de correo, de hospedaje, del navegador o del
          dispositivo;
        </li>
        <li>
          pérdida del progreso local, de respuestas de examen o de cualquier
          dato almacenado en el equipo de la persona usuaria;
        </li>
        <li>
          uso no autorizado de la cuenta cuando las credenciales estaban bajo
          control del titular;
        </li>
        <li>
          caso fortuito, fuerza mayor, hechos de autoridad o indisponibilidad de
          un inmueble.
        </li>
      </ul>
      <p>
        Cuando, no obstante esta exención, una norma imperativa imponga alguna
        responsabilidad, ésta se limita al monto efectivamente pagado a {brand}{" "}
        por el producto concreto que haya originado la reclamación, durante los
        tres meses previos al hecho, y solo por daños directos debidamente
        acreditados. Quedan excluidos, hasta donde la ley lo permita, el lucro
        cesante, el daño punitivo, la pérdida de chance y los daños indirectos.
      </p>
      <p>
        Nada en este aviso pretende excluir la responsabilidad que la ley
        declare irrenunciable, en particular la derivada de dolo directo
        debidamente juzgado. Toda cláusula se entiende reducida a ese máximo
        permitido, sin que el resto del aviso deje de valer.
      </p>

      <h2 id="indemnizacion">15. Indemnización a cargo de la persona usuaria</h2>
      <p>
        La persona usuaria se obliga a sacar en paz y a mantener indemne a{" "}
        {legalName}, a {brand} y a sus instructores, encargados y
        colaboradores frente a cualquier reclamación, sanción, daño, costo y
        honorario razonable de defensa que un tercero, un invitado, un
        empleador, un cliente, una sede o una autoridad les dirija con motivo
        del uso de la cuenta, de la exhibición de una certificación, de la
        conducta en un evento, de los datos de un invitado o del incumplimiento
        de este aviso. {brand} podrá asumir la defensa y la persona usuaria
        cooperará. Esta obligación sobrevive al cierre de la cuenta.
      </p>

      <h2 id="vigencia">16. Vigencia, cambios y cesión</h2>
      <p>
        Este aviso rige desde su publicación y mientras la persona use la
        plataforma o conserve una certificación o una membresía. {brand} puede
        modificarlo publicando la nueva versión en esta página. El uso posterior
        implica aceptación. {brand} puede ceder su posición contractual a quien
        continúe la operación de la marca, sin necesidad de consentimiento
        individual. La persona usuaria no puede ceder su cuenta ni sus
        certificados.
      </p>

      <h2 id="divisibilidad">17. Divisibilidad, integridad y tolerancia</h2>
      <p>
        Si alguna cláusula se declara nula o se reduce, las demás permanecen. La
        falta de ejercicio de un derecho no es renuncia. Este aviso, junto con
        el aviso de privacidad y las condiciones particulares de un producto que
        se publiquen en la página de ese producto, constituyen el acuerdo
        íntegro sobre el uso de la plataforma y sustituyen entendidos previos,
        verbales o por redes, que lo contradigan. Los encabezados son solo de
        lectura.
      </p>

      <h2 id="ley">18. Ley aplicable y jurisdicción</h2>
      <p>
        Este aviso se rige por las leyes federales de los Estados Unidos
        Mexicanos y, en lo conducente, por las del fuero local que corresponda al
        domicilio del Responsable. Salvo fuero irrenunciable a favor de una
        persona consumidora, las partes se someten a los tribunales competentes
        de la Ciudad de México, y renuncian a cualquier otro fuero que pudiera
        corresponderles por razón de su domicilio presente o futuro.
      </p>

      <h2 id="contacto">19. Contacto</h2>
      <p>
        Las comunicaciones formales se presentan mediante {legalEmail}. Un
        mensaje en
        redes, en un evento o a un instructor no constituye notificación fehaciente
        ni modifica este aviso. La respuesta a una consulta es informativa y no
        crea asesoría profesional ni amplía las obligaciones de {brand} más
        allá de este texto.
      </p>

      <h2 id="autoria">20. Autoría, titularidad y reserva de reproducción</h2>
      <p>
        Se hace constar que el código fuente, la arquitectura, la implementación
        y los demás elementos de programación que integran este sitio web, así
        como la creación, la estructura, la redacción y los materiales de los
        cursos publicados en la plataforma, son obra de Cristopher Emiliano
        Carrada Rodríguez. A dicho autor corresponden, conforme a la Ley Federal
        del Derecho de Autor, los derechos morales de paternidad, de integridad,
        de divulgación y de oposición, los cuales son irrenunciables e
        inalienables, y, en cuanto no medie cesión expresa y por escrito, los
        derechos patrimoniales de explotación sobre esas obras.
      </p>
      <p>
        Quedan expresamente reservados, en favor de Cristopher Emiliano Carrada
        Rodríguez y con el alcance que la ley reconoce al autor, los derechos de
        reproducción, distribución, comunicación pública, puesta a disposición,
        transformación, adaptación, traducción, compilación, arreglo y cualquier
        otra forma de uso o explotación, total o parcial, del código del sitio y
        de los cursos, por cualquier medio, soporte o procedimiento, conocido o
        por conocerse. Esa reserva comprende el almacenamiento digital, la copia
        técnica no indispensable para la consulta autorizada, la extracción
        automatizada y el empleo de la obra para entrenar, ajustar o alimentar
        sistemas de inteligencia artificial.
      </p>
      <p>
        La licencia de consulta que este aviso concede a la persona usuaria es
        personal, limitada, revocable, no exclusiva e intransferible, y se
        agota en el estudio en línea de los contenidos a los que tenga acceso.
        No autoriza a reproducir, fijar, comunicar públicamente, sublicenciar,
        revender ni transformar el código ni los cursos, ni a ostentar su
        autoría. Toda reproducción o explotación no autorizada por escrito por
        Cristopher Emiliano Carrada Rodríguez constituye una infracción a los
        derechos de autor y podrá perseguirse por las vías civil, administrativa
        y penal que correspondan, sin perjuicio de la reparación de los daños y
        perjuicios.
      </p>
      <p>
        La operación de la plataforma bajo la marca {brand} y la mención del
        Responsable en las cláusulas anteriores no alteran la autoría aquí
        declarada. En lo relativo al código de este sitio y a la creación de
        los cursos, la presente cláusula prevalece sobre cualquier enunciado
        general de titularidad que pudiera leerse en sentido distinto.
      </p>

      <h2 id="examenes">21. Exámenes, inteligencia artificial y trampa</h2>
      <p>
        Los exámenes de repaso comprueban el desempeño personal de quien
        presenta. Queda prohibido resolverlos con un sistema de inteligencia
        artificial, con un buscador, con otra persona, con notas tomadas durante
        el propio examen o con cualquier medio distinto de lo que la persona ya
        sepa al empezar. También queda prohibido fotografiar, copiar, dictar o
        reenviar las preguntas, las opciones o las respuestas.
      </p>
      <p>
        Para ese fin, cada pregunta se presenta aislada, con un límite de 45
        segundos, en un orden que cambia en cada intento y con las opciones
        igualmente reordenadas. Salir de la página del examen —incluido cambiar
        de pestaña o pasar la ventana a segundo plano— se registra. A la
        tercera salida el intento se cierra, no aprueba y no revela la clave.
        Esas reglas forman parte de este aviso.
      </p>
      <p>
        La membresía, el pago de cualquier cuota y la antigüedad en la
        plataforma no autorizan a eludirlas ni atenúan el incumplimiento. Si
        {brand} estima, de buena fe, que hubo trampa, consulta externa o uso de
        inteligencia artificial durante un examen, puede, sin perjuicio de lo
        demás previsto en este aviso: anular el intento; negar o revocar la
        certificación correspondiente y las que dependan de ese resultado;
        suspender o cancelar la cuenta; y dar por terminada la membresía, sin
        reembolso de las cuotas ya pagadas y sin derecho a conservar el acceso
        a los beneficios que esa membresía otorgaba.
      </p>
      <p>
        La reincidencia, la difusión de reactivos o el uso del examen para
        entrenar o alimentar un sistema ajeno se consideran incumplimiento
        grave. {brand} puede conservar el registro del intento cerrado, negar
        exámenes futuros y ejercer las acciones civiles que correspondan por la
        reproducción no autorizada de los reactivos. Nada de lo anterior
        sustituye la responsabilidad que una ley imperativa imponga, ni la
        limita cuando esa ley lo prohíba.
      </p>
    </article>
  )
}
