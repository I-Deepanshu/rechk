import type React from "react"
import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import ClientWrapper from "@/components/client-wrapper"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RECHK - Research Paper Analysis Tool",
  description: "Analyze, visualize, and improve your academic papers with our advanced tools",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
        //   attribute="class"
        //   defaultTheme="system"
        //   enableSystem
        //   disableTransitionOnChange
        >
          <ClientWrapper>{children}</ClientWrapper>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
