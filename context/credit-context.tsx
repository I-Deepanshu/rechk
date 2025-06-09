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

      // Load credits from localStorage (in real app, this would be from API)
      const storedCredits = localStorage.getItem(`credits_${user?.uid}`)
      const userCredits = storedCredits ? Number.parseInt(storedCredits) : 2 // 2 free trial credits

      // Load transactions
      const storedTransactions = localStorage.getItem(`transactions_${user?.uid}`)
      const userTransactions = storedTransactions ? JSON.parse(storedTransactions) : []

      // Load analyses
      const storedAnalyses = localStorage.getItem(`analyses_${user?.uid}`)
      const userAnalyses = storedAnalyses ? JSON.parse(storedAnalyses) : []

      setCredits(userCredits)
      setTransactions(userTransactions)
      setAnalyses(userAnalyses)

      // Give free credits on first signup
      if (!storedCredits) {
        localStorage.setItem(`credits_${user?.uid}`, "2")
        setCredits(2)
      }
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
      const newCredits = credits + creditsToAdd
      const transaction: Transaction = {
        id: `txn_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
        userId: user.uid,
        creditsAdded: creditsToAdd,
        amountPaid: amount,
        gatewayUsed: gateway,
        dateTime: new Date().toISOString(),
        status: "completed",
        transactionId,
      }

      // Update credits
      setCredits(newCredits)
      localStorage.setItem(`credits_${user.uid}`, newCredits.toString())

      // Add transaction
      const updatedTransactions = [transaction, ...transactions]
      setTransactions(updatedTransactions)
      localStorage.setItem(`transactions_${user.uid}`, JSON.stringify(updatedTransactions))

      console.log("Credits added successfully:", { creditsToAdd, newTotal: newCredits })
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
      const newCredits = credits - amount
      const analysis: Analysis = {
        ...analysisData,
        id: `analysis_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
        timestamp: new Date().toISOString(),
        creditsUsed: amount,
      }

      // Update credits
      setCredits(newCredits)
      localStorage.setItem(`credits_${user.uid}`, newCredits.toString())

      // Add analysis record
      const updatedAnalyses = [analysis, ...analyses]
      setAnalyses(updatedAnalyses)
      localStorage.setItem(`analyses_${user.uid}`, JSON.stringify(updatedAnalyses))

      console.log("Credits deducted successfully:", { amount, newTotal: newCredits })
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
