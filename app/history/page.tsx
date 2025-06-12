"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Calendar, FileText, BarChart3, Download, Eye, Trash2 } from "lucide-react"
import { FloatingElements3D } from "@/components/3d-floating-elements"

interface AnalysisHistory {
  id: string
  fileName: string
  targetTier: string
  timestamp: string
  plagiarismScore: number
  aiScore: number
  publishabilityScore: number
  status: "completed" | "processing" | "failed"
}

export default function History() {
  const [analyses, setAnalyses] = useState<AnalysisHistory[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Simulate loading analysis history
    setTimeout(() => {
      const mockHistory: AnalysisHistory[] = [
        {
          id: "analysis_1",
          fileName: "machine_learning_research.pdf",
          targetTier: "Q1",
          timestamp: "2024-01-15T10:30:00Z",
          plagiarismScore: 12.5,
          aiScore: 5.2,
          publishabilityScore: 85.3,
          status: "completed",
        },
        {
          id: "analysis_2",
          fileName: "data_science_methodology.docx",
          targetTier: "Q2",
          timestamp: "2024-01-10T14:20:00Z",
          plagiarismScore: 8.1,
          aiScore: 2.8,
          publishabilityScore: 91.7,
          status: "completed",
        },
        {
          id: "analysis_3",
          fileName: "ai_ethics_framework.pdf",
          targetTier: "Q1",
          timestamp: "2024-01-05T09:15:00Z",
          plagiarismScore: 15.3,
          aiScore: 12.1,
          publishabilityScore: 78.9,
          status: "completed",
        },
      ]
      setAnalyses(mockHistory)
      setLoading(false)
    }, 1000)
  }, [])

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getScoreColor = (score: number, isReverse = false) => {
    if (isReverse) {
      if (score < 30) return "text-green-600 dark:text-green-400"
      if (score < 70) return "text-yellow-600 dark:text-yellow-400"
      return "text-red-600 dark:text-red-400"
    } else {
      if (score >= 80) return "text-green-600 dark:text-green-400"
      if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
      return "text-red-600 dark:text-red-400"
    }
  }

  const deleteAnalysis = (id: string) => {
    setAnalyses(analyses.filter((analysis) => analysis.id !== id))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 relative overflow-hidden">
        <FloatingElements3D />
        <div className="flex justify-center items-center h-64 relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 relative overflow-hidden">
      <FloatingElements3D />

      <div className="max-w-6xl mx-auto py-12 px-4 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 dark:from-slate-100 dark:to-blue-400 bg-clip-text text-transparent mb-4">
            Analysis History
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            View and manage your previous research paper analyses
          </p>
        </div>

        {analyses.length === 0 ? (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-12 text-center">
            <FileText className="mx-auto h-16 w-16 text-slate-400 dark:text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">No analyses yet</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Upload your first research paper to get started</p>
            <button
              onClick={() => router.push("/upload")}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
            >
              Upload Paper
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {analyses.map((analysis) => (
              <div
                key={analysis.id}
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-2">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{analysis.fileName}</h3>
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 space-x-4">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(analysis.timestamp)}
                        </span>
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-medium">
                          {analysis.targetTier}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => router.push(`/analysis/${analysis.id}`)}
                      className="p-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
                      title="View Analysis"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      className="p-2 text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900 rounded-lg transition-colors"
                      title="Download Report"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => deleteAnalysis(analysis.id)}
                      className="p-2 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
                      title="Delete Analysis"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Plagiarism</span>
                      <BarChart3 className="h-4 w-4 text-red-500" />
                    </div>
                    <p className={`text-2xl font-bold ${getScoreColor(analysis.plagiarismScore, true)}`}>
                      {analysis.plagiarismScore}%
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">AI Content</span>
                      <BarChart3 className="h-4 w-4 text-yellow-500" />
                    </div>
                    <p className={`text-2xl font-bold ${getScoreColor(analysis.aiScore, true)}`}>{analysis.aiScore}%</p>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Publishability</span>
                      <BarChart3 className="h-4 w-4 text-green-500" />
                    </div>
                    <p className={`text-2xl font-bold ${getScoreColor(analysis.publishabilityScore)}`}>
                      {analysis.publishabilityScore}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
