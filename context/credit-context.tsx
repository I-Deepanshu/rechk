"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useAuth } from "./auth-context"

interface Transaction {
  id: string
  userId: string
  creditsAdded: number
  amountPaid: number
  gatewayUsed: "razorpay" | "stripe"
  dateTime: string
  status: "completed" | "pending" | "failed"
  transactionId: string
}

interface Analysis {
  id: string
  fileName: string
  hasDPI: boolean
  creditsUsed: number
  timestamp: string
  status: "completed" | "processing" | "failed"
}

interface CreditContextType {
  credits: number
  transactions: Transaction[]
  analyses: Analysis[]
  loading: boolean
  addCredits: (amount: number, credits: number, gateway: "razorpay" | "stripe", transactionId: string) => Promise<void>
  deductCredits: (amount: number, analysisData: Omit<Analysis, "id" | "timestamp">) => Promise<boolean>
  refreshData: () => Promise<void>
  calculateCredits: (hasPaper: boolean, hasZip: boolean) => number
}

const CreditContext = createContext<CreditContextType>({
  credits: 0,
  transactions: [],
  analyses: [],
  loading: true,
  addCredits: async () => {},
  deductCredits: async () => false,
  refreshData: async () => {},
  calculateCredits: () => 1,
})

export function useCredits() {
  return useContext(CreditContext)
}

export function CreditProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated } = useAuth()
  const [credits, setCredits] = useState(0)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [analyses, setAnalyses] = useState<Analysis[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isAuthenticated && user) {
      loadUserData()
    } else {
      setCredits(0)
      setTransactions([])
      setAnalyses([])
      setLoading(false)
    }
  }, [isAuthenticated, user])

  const loadUserData = async () => {
    try {
      setLoading(true)
      // Fetch credits and transactions from backend API
      const [creditsRes, transactionsRes, analysesRes] = await Promise.all([
        fetch('/api/credits', { credentials: 'include' }),
        fetch('/api/transactions', { credentials: 'include' }),
        fetch('/api/analyses', { credentials: 'include' }),
      ])
      const creditsData = creditsRes.ok ? await creditsRes.json() : { credits: 0 }
      const transactionsData = transactionsRes.ok ? await transactionsRes.json() : { transactions: [] }
      const analysesData = analysesRes.ok ? await analysesRes.json() : { analyses: [] }
      setCredits(creditsData.credits || 0)
      setTransactions(transactionsData.transactions || [])
      setAnalyses(analysesData.analyses || [])
    } catch (error) {
      console.error("Error loading user data:", error)
    } finally {
      setLoading(false)
    }
  }

  const addCredits = async (
    amount: number,
    creditsToAdd: number,
    gateway: "razorpay" | "stripe",
    transactionId: string,
  ) => {
    if (!user) return
    try {
      // Call backend API to add credits and record transaction
      await fetch('/api/credits/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ amount, creditsToAdd, gateway, transactionId }),
      })
      await loadUserData()
    } catch (error) {
      console.error("Error adding credits:", error)
      throw error
    }
  }

  const deductCredits = async (amount: number, analysisData: Omit<Analysis, "id" | "timestamp">): Promise<boolean> => {
    if (!user) return false
    if (credits < amount) {
      return false // Insufficient credits
    }
    try {
      // Call backend API to deduct credits and record analysis
      const res = await fetch('/api/credits/deduct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ amount, analysisData }),
      })
      if (!res.ok) return false
      await loadUserData()
      return true
    } catch (error) {
      console.error("Error deducting credits:", error)
      return false
    }
  }

  const refreshData = async () => {
    await loadUserData()
  }

  const calculateCredits = (hasPaper: boolean, hasZip: boolean): number => {
    if (!hasPaper) return 0
    return hasZip ? 1.5 : 1
  }

  const value = {
    credits,
    transactions,
    analyses,
    loading,
    addCredits,
    deductCredits,
    refreshData,
    calculateCredits,
  }

  return <CreditContext.Provider value={value}>{children}</CreditContext.Provider>
}
