import type { Metadata } from "next"

import { About } from "@/components/landing/about"

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "CALMECAC toma su nombre de las escuelas náhuatl de alta formación y prepara a las nuevas generaciones en económico-administrativas.",
}

export default function AboutPage() {
  return <About asPage />
}
