import type { Metadata } from "next"
import { DM_Sans, DM_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { AIConsultant } from "@/components/features/AIConsultant"
import { GlobalSearch } from "@/components/features/GlobalSearch"
import { AnalyticsProvider } from "@/components/features/AnalyticsProvider"

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
})

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "AttoScale Data Centre | Ghana's Trusted Data Infrastructure Partner",
  description:
    "Secure hosting, reliable colocation, and enterprise-grade infrastructure in Ghana. Built for organisations that cannot afford downtime.",
  metadataBase: new URL("https://attoscale.com"),
  openGraph: {
    title: "AttoScale Data Centre | Ghana-Owned Data Infrastructure",
    description:
      "Secure hosting, reliable colocation, and enterprise-grade infrastructure in Ghana. Data sovereignty guaranteed.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <AnalyticsProvider>
          <GlobalSearch />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AIConsultant />
        </AnalyticsProvider>
      </body>
    </html>
  )
}
