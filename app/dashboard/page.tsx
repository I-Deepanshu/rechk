"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, FileText, Eye, Plus, Coins, History, BarChart3, AlertCircle, CheckCircle } from "lucide-react"
import { FloatingElements3D } from "@/components/3d-floating-elements"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth()
  const { credits, transactions, analyses, loading, refreshData } = useCredits()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (isAuthenticated) {
      refreshData()
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push("/login")
    }
  }, [mounted, isAuthenticated, router])

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "processing":
        return <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-blue-500"></div>
      case "failed":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const totalSpent = transactions.reduce((sum, txn) => sum + txn.amountPaid, 0)
  const totalCreditsEarned = transactions.reduce((sum, txn) => sum + txn.creditsAdded, 0)
  const totalCreditsUsed = analyses.reduce((sum, analysis) => sum + analysis.creditsUsed, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 relative overflow-hidden">
      <FloatingElements3D />

      <div className="max-w-7xl mx-auto py-8 px-4 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            Welcome back, {user?.displayName || "User"}!
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Manage your research analysis credits and view your activity.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Available Credits</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{credits}</p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-3">
                <Coins className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={() => router.push("/pricing")}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Credits
              </button>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Total Analyses</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{analyses.length}</p>
              </div>
              <div className="bg-green-100 dark:bg-green-900 rounded-full p-3">
                <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Credits Used</p>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{totalCreditsUsed}</p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-3">
                <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Total Spent</p>
                <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">₹{totalSpent}</p>
              </div>
              <div className="bg-amber-100 dark:bg-amber-900 rounded-full p-3">
                <CreditCard className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => router.push("/upload")}
            className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-left"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-3">
                <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">New Analysis</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Upload and analyze a research paper</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => router.push("/pricing")}
            className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-left"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-100 dark:bg-green-900 rounded-full p-3">
                <Plus className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Buy Credits</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Purchase more analysis credits</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => router.push("/history")}
            className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-left"
          >
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-3">
                <History className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">View History</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">See all your past analyses</p>
              </div>
            </div>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Analyses */}
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Recent Analyses
              </h2>
              <button
                onClick={() => router.push("/history")}
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
              >
                View All
              </button>
            </div>

            {analyses.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">No analyses yet</p>
                <button
                  onClick={() => router.push("/upload")}
                  className="mt-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                >
                  Upload your first paper
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {analyses.slice(0, 5).map((analysis) => (
                  <div
                    key={analysis.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(analysis.status)}
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-100">{analysis.fileName}</p>
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                          <span>{formatDate(analysis.timestamp)}</span>
                          <span>{analysis.creditsUsed} credits</span>
                          {analysis.hasDPI && (
                            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">
                              DPI
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {analysis.status === "completed" && (
                      <button
                        onClick={() => router.push(`/analysis/${analysis.id}`)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transaction History */}
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 dark:border-slate-700/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-green-600 dark:text-green-400" />
                Transaction History
              </h2>
            </div>

            {transactions.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">No transactions yet</p>
                <button
                  onClick={() => router.push("/pricing")}
                  className="mt-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium"
                >
                  Purchase credits
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {transactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 dark:bg-green-900 rounded-full p-2">
                        <Plus className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-100">
                          +{transaction.creditsAdded} credits
                        </p>
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                          <span>{formatDate(transaction.dateTime)}</span>
                          <span className="capitalize">{transaction.gatewayUsed}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-slate-800 dark:text-slate-100">₹{transaction.amountPaid}</p>
                      <p className="text-xs text-green-600 dark:text-green-400">{transaction.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
