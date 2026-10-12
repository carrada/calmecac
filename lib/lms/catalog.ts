export type CatalogCourse = {
  slug: string
  title: string
  focus: string
  duration: string
  units: string[]
}

export const catalogCourses: CatalogCourse[] = [
  {
    slug: "piensa-como-un-cfo",
    title: "Piensa como un CFO: Estrategia y Toma de Decisiones",
    focus:
      "Pasar de hacer números a tomar decisiones directivas. Enseña a evaluar si un proyecto es rentable y cómo financiarlo.",
    duration: "20 horas (4 unidades teóricas + exámenes)",
    units: [
      "El mindset del CFO y la creación de valor (ROIC, WACC, costo de oportunidad).",
      "Estrategia de inversión y presupuesto de capital (VAN, TIR y fusiones y adquisiciones).",
      "Financiamiento, deuda y liquidez (estructura de capital y dividendos).",
      "Gestión de riesgos y finanzas conductuales en la directiva.",
    ],
  },
  {
    slug: "ia-en-finanzas",
    title: "Impacto de la Inteligencia Artificial en las Finanzas y Negocios",
    focus:
      "Estrategia de negocios, sin programación. Enseña cómo los LLMs, el machine learning y los algoritmos están cambiando la banca y la contabilidad tradicional, y cómo usarlos a favor.",
    duration: "20 horas (4 unidades teóricas + exámenes)",
    units: [
      "Fundamentos de IA y la transformación administrativa (machine learning frente a IA generativa).",
      "Wealth management e inversiones (robo-advisors, quants y trading algorítmico).",
      "Riesgo, contabilidad y automatización (credit scoring alternativo, prevención de fraudes y RPA).",
      "Estrategia directiva, ética y el futuro del profesional financiero.",
    ],
  },
  {
    slug: "psicologia-de-los-mercados",
    title: "Psicología de los Mercados: Economía Narrativa y Finanzas Conductuales",
    focus:
      "Desarma la idea de que los mercados son matemáticamente perfectos. Enseña cómo el pánico, el ego, el FOMO y las historias virales mueven la economía real.",
    duration: "20 horas (4 unidades teóricas + exámenes)",
    units: [
      "La ilusión de la racionalidad (el fin del homo economicus y la teoría de las perspectivas).",
      "Los sesgos cognitivos (ego, contabilidad mental y comportamiento de rebaño y burbujas).",
      "Economía narrativa (cómo historias virales como GameStop o cripto mueven millones).",
      "Arquitectura de decisiones (cómo usar nudges en una empresa para guiar decisiones).",
    ],
  },
]
