"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Header from "@/components/header"
import { AuthProvider } from "@/context/auth-context"
import { CreditProvider } from "@/context/credit-context"

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <CreditProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <main className="min-h-screen">{children}</main>
        </div>
      </CreditProvider>
    </AuthProvider>
  )
}
