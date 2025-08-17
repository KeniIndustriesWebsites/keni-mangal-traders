import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Mangal Trading - Floor & Wall Coverings | New Delhi",
  description:
    "Mangal Trading specializes in manufacturing and trading of wooden floorings, vinyl floorings, venetian & vertical blinds, awnings, PVC floorings, aluminum doors & partitions in New Delhi.",
  keywords:
    "flooring, wooden flooring, vinyl flooring, blinds, awnings, PVC flooring, aluminum doors, partitions, New Delhi, Mangal Trading",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
  scroll-behavior: smooth;
}
        `}</style>
      </head>
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
