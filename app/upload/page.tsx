"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AlertCircle, Upload, FileText, CheckCircle, Coins, Info } from "lucide-react"
import { FloatingElements3D } from "@/components/3d-floating-elements"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]
const ALLOWED_ZIP_TYPES = ["application/zip", "application/x-zip-compressed", "application/octet-stream"]
const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [zipFile, setZipFile] = useState<File | null>(null)
  const [targetTier, setTargetTier] = useState("Q1")
  const [dragActive, setDragActive] = useState(false)
  const [zipDragActive, setZipDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [fileError, setFileError] = useState("")
  const [zipError, setZipError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const zipInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const { isAuthenticated } = useAuth()
  const { credits, calculateCredits, deductCredits } = useCredits()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  const requiredCredits = calculateCredits(!!file, !!zipFile)
  const hasInsufficientCredits = requiredCredits > credits

  const validateFile = (file: File): boolean => {
    setFileError("")

    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setFileError("Please upload a valid document file (PDF, DOC, or DOCX).")
      return false
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError(`File size exceeds the maximum limit of ${MAX_FILE_SIZE / (1024 * 1024)}MB.`)
      return false
    }

    return true
  }

  const validateZipFile = (file: File): boolean => {
    setZipError("")

    if (!ALLOWED_ZIP_TYPES.includes(file.type)) {
      setZipError("Please upload a valid ZIP file.")
      return false
    }

    if (file.size > MAX_FILE_SIZE) {
      setZipError(`File size exceeds the maximum limit of ${MAX_FILE_SIZE / (1024 * 1024)}MB.`)
      return false
    }

    return true
  }

  const handleFileDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleZipDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setZipDragActive(true)
    } else if (e.type === "dragleave") {
      setZipDragActive(false)
    }
  }

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = e.dataTransfer.files
    if (droppedFiles?.[0]) {
      if (validateFile(droppedFiles[0])) {
        setFile(droppedFiles[0])
      }
    }
  }

  const handleZipDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setZipDragActive(false)

    const droppedFiles = e.dataTransfer.files
    if (droppedFiles?.[0]) {
      if (validateZipFile(droppedFiles[0])) {
        setZipFile(droppedFiles[0])
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      if (validateFile(e.target.files[0])) {
        setFile(e.target.files[0])
      } else {
        e.target.value = ""
      }
    }
  }

  const handleZipFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      if (validateZipFile(e.target.files[0])) {
        setZipFile(e.target.files[0])
      } else {
        e.target.value = ""
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!file) {
      setError("Please select a document file to upload.")
      return
    }

    if (hasInsufficientCredits) {
      setError(`Insufficient credits. You need ${requiredCredits} credits but only have ${credits}.`)
      return
    }

    setLoading(true)

    try {
      // Deduct credits first
      const success = await deductCredits(requiredCredits, {
        fileName: file.name,
        hasDPI: !!zipFile,
        status: "processing",
      })

      if (!success) {
        throw new Error("Failed to deduct credits")
      }

      // Generate analysis ID
      const analysisId = "analysis_" + Math.random().toString(36).substring(2, 15)

      // Store file metadata
      const targetTierMapping = {
        Q1: "Q1",
        Q2: "Q2",
        Q3: "Q3",
        Q4: "Q4",
        general: "Q1", // General assessment maps to Q1
      }

      const uploadData = {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        targetTier: targetTierMapping[targetTier as keyof typeof targetTierMapping] || "Q1",
        hasZipFile: !!zipFile,
        zipFileName: zipFile?.name || null,
        zipFileSize: zipFile?.size || null,
        zipFileType: zipFile?.type || null,
        timestamp: new Date().toISOString(),
        creditsUsed: requiredCredits,
      }

      // Store files temporarily
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(
          `rechk_file_${analysisId}`,
          JSON.stringify({
            name: file.name,
            type: file.type,
            size: file.size,
          }),
        )

        if (zipFile) {
          window.sessionStorage.setItem(
            `rechk_zip_${analysisId}`,
            JSON.stringify({
              name: zipFile.name,
              type: zipFile.type,
              size: zipFile.size,
            }),
          )
        }

        // @ts-ignore
        window.__rechk_files = {
          mainFile: file,
          zipFile: zipFile,
        }
      }

      localStorage.setItem("rechk_pending_upload", JSON.stringify(uploadData))

      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Redirect directly to analysis (skip payment since credits are already deducted)
      router.push(`/analysis/${analysisId}`)
    } catch (err) {
      console.error("Upload Error:", err)
      setError(err instanceof Error ? err.message : "Failed to process upload. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 relative overflow-hidden">
      <FloatingElements3D />

      <div className="max-w-4xl mx-auto py-12 px-4 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 dark:from-slate-100 dark:to-blue-400 bg-clip-text text-transparent mb-4">
            Upload Research Paper
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Upload your research paper for comprehensive AI-powered analysis including plagiarism detection, AI content
            identification, and publication readiness assessment.
          </p>
        </div>

        {/* Credits Info */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Coins className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                  Available Credits: {credits}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Required for this analysis: {requiredCredits} credit{requiredCredits !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            {hasInsufficientCredits && (
              <button
                onClick={() => router.push("/pricing")}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                Buy Credits
              </button>
            )}
          </div>

          {hasInsufficientCredits && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <p className="text-sm text-red-700 dark:text-red-400">
                  Insufficient credits. You need {requiredCredits} credits but only have {credits}.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Document File Upload */}
            <div>
              <label className="block text-slate-700 dark:text-slate-300 text-sm font-semibold mb-3" htmlFor="paper">
                Research Paper (PDF, DOC, DOCX) <span className="text-red-500">*</span>
              </label>
              <div
                className={`border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
                  dragActive
                    ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/20"
                    : fileError
                      ? "border-red-400 bg-red-50/50 dark:bg-red-900/20"
                      : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500"
                }`}
                onDragEnter={handleFileDrag}
                onDragOver={handleFileDrag}
                onDragLeave={handleFileDrag}
                onDrop={handleFileDrop}
              >
                <div className="text-center">
                  {file ? (
                    <div className="space-y-3">
                      <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
                      <div>
                        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">{file.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null)
                          if (fileInputRef.current) fileInputRef.current.value = ""
                        }}
                        className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium"
                      >
                        Remove File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="mx-auto h-16 w-16 text-slate-400 dark:text-slate-500" />
                      <div>
                        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">
                          Drag and drop your document here
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">or click to browse files</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
                      >
                        Browse Files
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>
                  )}
                </div>
              </div>
              {fileError && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" /> {fileError}
                </p>
              )}
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Accepted formats: PDF, DOC, DOCX. Maximum file size: 50MB
              </p>
            </div>

            {/* ZIP File Upload (Optional) */}
            <div>
              <label className="block text-slate-700 dark:text-slate-300 text-sm font-semibold mb-3" htmlFor="zip">
                Supplementary Materials (ZIP){" "}
                <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">
                  (Optional - +0.5 credits)
                </span>
              </label>
              <div
                className={`border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
                  zipDragActive
                    ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/20"
                    : zipError
                      ? "border-red-400 bg-red-50/50 dark:bg-red-900/20"
                      : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500"
                }`}
                onDragEnter={handleZipDrag}
                onDragOver={handleZipDrag}
                onDragLeave={handleZipDrag}
                onDrop={handleZipDrop}
              >
                <div className="text-center">
                  {zipFile ? (
                    <div className="space-y-3">
                      <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
                      <div>
                        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">{zipFile.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {(zipFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setZipFile(null)
                          if (zipInputRef.current) zipInputRef.current.value = ""
                        }}
                        className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium"
                      >
                        Remove File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <FileText className="mx-auto h-16 w-16 text-slate-400 dark:text-slate-500" />
                      <div>
                        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">
                          Drag and drop your ZIP file here
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">or click to browse files</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => zipInputRef.current?.click()}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-medium rounded-lg hover:from-slate-700 hover:to-slate-800 transition-all duration-300 transform hover:scale-105"
                      >
                        Browse Files
                      </button>
                      <input
                        ref={zipInputRef}
                        type="file"
                        accept=".zip"
                        onChange={handleZipFileChange}
                        className="hidden"
                      />
                    </div>
                  )}
                </div>
              </div>
              {zipError && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" /> {zipError}
                </p>
              )}
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Optional: Include supplementary materials like images or data tables in a ZIP file for enhanced
                analysis. This will use an additional 0.5 credits.
              </p>
            </div>

            {/* Target Tier Selection */}
            <div>
              <label
                className="block text-slate-700 dark:text-slate-300 text-sm font-semibold mb-3"
                htmlFor="targetTier"
              >
                Target Journal Tier
              </label>
              <select
                id="targetTier"
                value={targetTier}
                onChange={(e) => setTargetTier(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              >
                <option value="Q1">Q1 - Top Tier Journals</option>
                <option value="Q2">Q2 - High Quality Journals</option>
                <option value="Q3">Q3 - Mid-Range Journals</option>
                <option value="Q4">Q4 - Emerging Journals</option>
                <option value="general">General Assessment</option>
              </select>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Select the journal tier you're targeting to receive tailored analysis based on that tier's standards.
              </p>
            </div>

            {/* Credit Usage Preview */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3 mb-3">
                <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Credit Usage Preview</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Basic paper analysis:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">1 credit</span>
                </div>
                {zipFile && (
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">DPI file analysis:</span>
                    <span className="font-medium text-slate-800 dark:text-slate-100">+0.5 credits</span>
                  </div>
                )}
                <div className="border-t border-blue-200 dark:border-blue-700 pt-2 flex justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">Total credits required:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {requiredCredits} credit{requiredCredits !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Your available credits:</span>
                  <span
                    className={`font-medium ${credits >= requiredCredits ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
                  >
                    {credits} credit{credits !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                  <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <div className="flex items-center">
                  <svg
                    className="animate-spin h-5 w-5 text-blue-500 mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Processing your upload and starting analysis...
                  </p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!file || loading || hasInsufficientCredits}
                className={`px-8 py-4 text-white font-semibold rounded-xl transition-all duration-300 transform ${
                  !file || loading || hasInsufficientCredits
                    ? "bg-slate-300 dark:bg-slate-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-105 shadow-lg hover:shadow-xl"
                }`}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing Analysis...
                  </span>
                ) : hasInsufficientCredits ? (
                  "Insufficient Credits"
                ) : (
                  `Start Analysis (${requiredCredits} credit${requiredCredits !== 1 ? "s" : ""})`
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
