import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import "dots-swarm/ui.css"
import ConvexClientProvider from "@/components/ConvexClientProvider"
import { PostHogProvider } from "@/components/PostHogProvider"
import { MottyWidget } from "@/components/motty/MottyWidget"
import { ACADEMY_META } from "@/content/academy"
import { getSiteUrl } from "@/lib/site-url"
import { cn } from "@/lib/utils";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
})

const jura = localFont({
  src: "./fonts/jura-latin.woff2",
  weight: "700",
  variable: "--font-jura",
  display: "swap",
})

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: ACADEMY_META.title,
  description: ACADEMY_META.description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: ACADEMY_META.orgName,
    title: ACADEMY_META.title,
    description: ACADEMY_META.description,
    images: [
      {
        url: "/og-academia.jpg",
        width: 1200,
        height: 630,
        alt: "MotusDAO Academia — Cursos de práctica clínica digital para psicólogos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ACADEMY_META.title,
    description: ACADEMY_META.description,
    images: ["/og-academia.jpg"],
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      data-landing-theme="dark"
      className={cn(jura.variable, inter.variable, "font-sans", geist.variable)}
    >
      <body>
        <PostHogProvider>
          <ConvexClientProvider>
            {children}
            <MottyWidget />
          </ConvexClientProvider>
        </PostHogProvider>
      </body>
    </html>
  )
}
