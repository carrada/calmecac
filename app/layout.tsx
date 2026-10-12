import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import localFont from "next/font/local"

import { AccountProgressSync } from "@/components/lms/account-progress-sync"
import { JsonLd } from "@/components/seo/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { graph, organizationSchema, websiteSchema } from "@/lib/seo/schema"
import { siteDescription, siteUrl } from "@/lib/seo/site"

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
  metadataBase: new URL(siteUrl),
  applicationName: "CALMECAC",
  title: {
    default: "Certificaciones gratis en finanzas y negocios",
    template: "CALMECAC · %s",
  },
  description: siteDescription,
  category: "education",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "CALMECAC",
    title: "CALMECAC · Certificaciones gratis en finanzas y negocios",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "CALMECAC · Certificaciones gratis en finanzas y negocios",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#008080",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <AccountProgressSync />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
