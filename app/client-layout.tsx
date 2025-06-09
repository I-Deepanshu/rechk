"use client"

import type React from "react"

import { AuthProvider } from "@/context/auth-context"
import { CreditProvider } from "@/context/credit-context"
import Header from "@/components/header"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CreditProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <main>{children}</main>
        </div>
      </CreditProvider>
    </AuthProvider>
  )
}
