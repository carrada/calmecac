import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import localFont from "next/font/local"

import { AccountProgressSync } from "@/components/lms/account-progress-sync"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

import "./globals.css"

const display = localFont({
  src: "../Protest_Guerrilla/ProtestGuerrilla-Regular.ttf",
  variable: "--font-display",
  weight: "400",
  display: "swap",
})

const sans = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-face",
  display: "swap",
})

export const metadata: Metadata = {
  applicationName: "CALMECAC",
  title: {
    default: "CALMECAC",
    template: "CALMECAC · %s",
  },
  description:
    "Certificaciones low-ticket y membresía con networking presencial para estudiantes del área económico-administrativa.",
  openGraph: {
    siteName: "CALMECAC",
    title: "CALMECAC",
    description:
      "Certificaciones low-ticket y membresía con networking presencial para estudiantes del área económico-administrativa.",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <AccountProgressSync />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
