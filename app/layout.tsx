import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import ClientWrapper from "@/components/client-wrapper"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RECHK - Research Paper Analysis Tool",
  description: "Analyze, visualize, and improve your academic papers with our advanced tools",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Suspense>
          <ClientWrapper>{children}</ClientWrapper>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
