"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"
import { AlertCircle } from "lucide-react"

interface PaperDetails {
  id: string
  fileName: string
  fileSize: number
  targetTier: string
  hasZipFile: boolean
  zipFileName: string | null
  zipFileSize: number | null
}

// Add this TypeScript declaration at the top of the file, after the imports
declare global {
  interface Window {
    __rechk_files?: {
      mainFile: File
      zipFile: File | null
    }
    Razorpay?: any;
  }
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-sdk')) return resolve(true);
    const script = document.createElement('script');
    script.id = 'razorpay-sdk';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Payment({ params }: { params: { analysisId: string } }) {
  const { analysisId } = params
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()
  const { deductCredits, refreshData } = useCredits()
  const [loading, setLoading] = useState(true)
  const [processingPayment, setProcessingPayment] = useState(false)
  const [analyzingPaper, setAnalyzingPaper] = useState(false)
  const [paperDetails, setPaperDetails] = useState<PaperDetails>({
    id: "",
    fileName: "",
    fileSize: 0,
    targetTier: "",
    hasZipFile: false,
    zipFileName: null,
    zipFileSize: null,
  })
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [error, setError] = useState("")

  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      router.push("/login?redirect=/payment/" + analysisId);
      return;
    }

    const storedUpload = localStorage.getItem("rechk_pending_upload")

    if (storedUpload) {
      try {
        const parsedData = JSON.parse(storedUpload)
        setPaperDetails({
          id: analysisId,
          fileName: parsedData.fileName || "Research Paper.pdf",
          fileSize: parsedData.fileSize ? parsedData.fileSize / (1024 * 1024) : 2.45,
          targetTier: parsedData.targetTier || "Q1",
          hasZipFile: parsedData.hasZipFile || false,
          zipFileName: parsedData.zipFileName || null,
          zipFileSize: parsedData.zipFileSize ? parsedData.zipFileSize / (1024 * 1024) : null,
        })
        setLoading(false)
        return
      } catch (error) {
        console.error("Error parsing stored upload:", error)
      }
    }

    setTimeout(() => {
      setPaperDetails({
        id: analysisId,
        fileName: "Research Paper on Machine Learning.pdf",
        fileSize: 2.45,
        targetTier: "Q1",
        hasZipFile: false,
        zipFileName: null,
        zipFileSize: null,
      })
      setLoading(false)
    }, 1000)
  }, [analysisId, isAuthenticated, router])

  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method)
  }

  const initiatePayment = async () => {
    if (!isAuthenticated) {
      router.push("/login?redirect=/payment/" + analysisId);
      return;
    }

    setProcessingPayment(true);
    setError("");
    try {
      await loadRazorpayScript();
      // Calculate credits needed based on paper details
      const creditsNeeded = paperDetails.hasZipFile ? 1.5 : 1;
      const amount = creditsNeeded * 50; // ₹50 per credit

      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currency: 'INR', receipt: `analysis_${analysisId}_${Date.now()}` }),
      });
      const data = await res.json();
      if (!res.ok || !data.order) {
        window.alert("Failed to create payment order. Please try again.");
        setProcessingPayment(false);
        return;
      }
      const order = data.order;
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        window.alert("Razorpay key is not set in environment variables.");
        setProcessingPayment(false);
        return;
      }
      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: 'Rechk',
        description: `Analysis Payment - ${paperDetails.fileName}`,
        order_id: order.id,
        handler: async function (response: any) {
          try {
            // Payment success - deduct credits and start analysis
            const success = await deductCredits(creditsNeeded, {
              fileName: paperDetails.fileName,
              hasDPI: paperDetails.hasZipFile,
              creditsUsed: creditsNeeded,
              status: "processing"
            });

            if (success) {
              // Start analysis
              await handlePaymentSuccess(response);
            } else {
              setError("Failed to deduct credits. Please contact support.");
              setProcessingPayment(false);
            }
          } catch (error) {
            console.error("Error processing payment:", error);
            setError("Payment successful but analysis failed. Please contact support.");
            setProcessingPayment(false);
          }
        },
        prefill: {
          name: user?.displayName || '',
          email: user?.email || '',
        },
        notes: {
          planId: "single-analysis",
          credits: creditsNeeded,
          analysisId,
          userId: user?.id || '',
        },
        theme: { color: "#2563eb" },
      };
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        window.alert("Razorpay SDK failed to load. Please try again later.");
      }
      setProcessingPayment(false);
    } catch (err) {
      console.error("Payment error:", err);
      setError("Failed to process payment. Please try again.");
      setProcessingPayment(false);
    }
  };

  const callGradioAPI = async (uploadData: any) => {
    try {
      console.log("Calling Gradio API with real file data...")

      const { Client } = await import("@gradio/client")
      const client = await Client.connect("JARVIS-JI/RECHK")

      // Get the file objects from window.__rechk_files
      let documentFile: File | null = null
      let zipFileToSend: File | null = null

      if (typeof window !== "undefined" && window.__rechk_files) {
        documentFile = window.__rechk_files.mainFile
        zipFileToSend = window.__rechk_files.zipFile
      }

      // If we couldn't get the files from window object, create fallback files
      if (!documentFile) {
        console.warn("Main file not found in memory, creating fallback file")
        // Create a simple PDF-like file
        const pdfContent = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10, 37, 226, 227, 207, 211, 10])
        documentFile = new File([pdfContent], uploadData.fileName || "document.pdf", { type: "application/pdf" })
      }

      if (!zipFileToSend && uploadData.hasZipFile) {
        console.warn("ZIP file not found in memory, creating empty ZIP file")
        // Create a proper empty ZIP file
        const emptyZipContent = new Uint8Array([
          0x50, 0x4b, 0x05, 0x06, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
          0x00, 0x00, 0x00, 0x00,
        ])
        zipFileToSend = new File([emptyZipContent], uploadData.zipFileName || "empty.zip", { type: "application/zip" })
      } else if (!zipFileToSend) {
        // Create a proper empty ZIP file when no ZIP is provided
        const emptyZipContent = new Uint8Array([
          0x50, 0x4b, 0x05, 0x06, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
          0x00, 0x00, 0x00, 0x00,
        ])
        zipFileToSend = new File([emptyZipContent], "empty.zip", { type: "application/zip" })
      }

      console.log("Document file:", {
        name: documentFile.name,
        size: documentFile.size,
        type: documentFile.type,
      })

      console.log("ZIP file:", {
        name: zipFileToSend.name,
        size: zipFileToSend.size,
        type: zipFileToSend.type,
      })

      console.log("Target tier:", uploadData.targetTier)

      // Make the API call with real files
      const result = await client.predict("/predict", {
        file_input: documentFile,
        zip_file: zipFileToSend,
        target_tier: uploadData.targetTier,
      })

      console.log("API Response received:", result)

      // Check if result is valid (has data property)
      if (!result || !result.data) {
        throw new Error("Invalid response from analysis API")
      }

      // Clean up the temporary file storage
      if (typeof window !== "undefined" && window.__rechk_files) {
        delete window.__rechk_files
      }

      return result
    } catch (apiError) {
      console.error("Gradio API Error:", apiError)
      throw apiError
    }
  }

  const handlePaymentSuccess = async (response: any) => {
    console.log("Payment successful", response)
    setProcessingPayment(false)
    setAnalyzingPaper(true)

    try {
      // Store payment info
      localStorage.setItem(
        "rechk_payment_" + analysisId,
        JSON.stringify({
          paymentId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id,
          timestamp: new Date().toISOString(),
          amount: 50.0,
          status: "completed",
        }),
      )

      // Get the stored file data
      const storedUpload = localStorage.getItem("rechk_pending_upload")
      if (!storedUpload) {
        throw new Error("No file data found")
      }

      const uploadData = JSON.parse(storedUpload)
      console.log("Processing upload data:", {
        fileName: uploadData.fileName,
        hasZipFile: uploadData.hasZipFile,
        targetTier: uploadData.targetTier,
      })

      // Call the real Gradio API
      const result = await callGradioAPI(uploadData)

      // Store the analysis result
      localStorage.setItem(
        "rechk_latest_analysis",
        JSON.stringify({
          id: analysisId,
          result: result.data,
          timestamp: new Date().toISOString(),
          fileName: uploadData.fileName,
          fileSize: uploadData.fileSize,
          targetTier: uploadData.targetTier,
          hasZipFile: uploadData.hasZipFile,
          zipFileName: uploadData.zipFileName,
        }),
      )

      // Store analysis results in database
      try {
        const analysisResults = Array.isArray(result.data) ? result.data[0] : ""
        const pdfReport = Array.isArray(result.data) && result.data[1] ? result.data[1] : null
        const creditsNeeded = uploadData.hasZipFile ? 1.5 : 1

        await fetch('/api/analyses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            fileName: uploadData.fileName,
            fileSize: uploadData.fileSize,
            fileType: uploadData.fileType,
            targetTier: uploadData.targetTier,
            hasZipFile: uploadData.hasZipFile,
            zipFileName: uploadData.zipFileName,
            zipFileSize: uploadData.zipFileSize,
            zipFileType: uploadData.zipFileType,
            creditsUsed: creditsNeeded,
            analysisResults: analysisResults,
            pdfReportUrl: pdfReport?.url,
            pdfReportName: pdfReport?.orig_name,
          }),
        })
      } catch (dbError) {
        console.error('Failed to store analysis in database:', dbError)
        // Continue with the flow even if database storage fails
      }

      // Clean up temporary storage
      localStorage.removeItem("rechk_pending_upload")

      setAnalyzingPaper(false)
      router.push(`/analysis/${analysisId}`)
    } catch (err) {
      console.error("Analysis error:", err)
      setError(
        "Payment successful, but analysis failed. Error: " + (err instanceof Error ? err.message : "Unknown error"),
      )
      setAnalyzingPaper(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading payment details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Payment</h1>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6 mb-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Order Summary</h2>

          <div className="space-y-3">
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Paper:</span>
              <span className="text-slate-800 font-medium">{paperDetails.fileName}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Size:</span>
              <span className="text-slate-800 font-medium">{paperDetails.fileSize.toFixed(2)} MB</span>
            </div>
            {paperDetails.hasZipFile && (
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">ZIP File:</span>
                <span className="text-slate-800 font-medium">
                  {paperDetails.zipFileName} ({paperDetails.zipFileSize?.toFixed(2)} MB)
                </span>
              </div>
            )}
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Target Tier:</span>
              <span className="text-slate-800 font-medium">{paperDetails.targetTier}</span>
            </div>
            <div className="flex justify-between pt-2">
              <span className="text-slate-800 font-medium">Total:</span>
              <span className="text-lg text-blue-600 font-bold">
                ₹{(paperDetails.hasZipFile ? 1.5 : 1) * 50}.00
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6 mb-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Payment Method</h2>

          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => handlePaymentMethodChange("card")}
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="flex items-center">
                  <svg className="h-8 w-8 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                    <path d="M2 10H22" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  Credit / Debit Card
                </span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => handlePaymentMethodChange("upi")}
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="flex items-center">
                  <svg className="h-8 w-8 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M7 12L10 15L17 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  UPI / QR Code
                </span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="netbanking"
                  checked={paymentMethod === "netbanking"}
                  onChange={() => handlePaymentMethodChange("netbanking")}
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="flex items-center">
                  <svg className="h-8 w-8 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Net Banking
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <svg
              className="h-5 w-5 text-blue-600 mt-0.5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <div className="text-sm text-blue-800">
              <p className="font-medium">Secure Payment</p>
              <p className="mt-1">
                Your payment information is processed securely. We do not store your credit card details.
              </p>
            </div>
          </div>
        </div>

        {analyzingPaper && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <svg
                className="animate-spin h-5 w-5 text-blue-600 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <p className="text-sm text-blue-800">Payment successful! Analyzing your paper with real API...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={initiatePayment}
            disabled={processingPayment || analyzingPaper}
            className={`px-6 py-3 text-white font-medium rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-500 ${
              processingPayment || analyzingPaper ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {processingPayment ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing Payment...
              </span>
            ) : analyzingPaper ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Analyzing Paper...
              </span>
            ) : (
              `Pay ₹${(paperDetails.hasZipFile ? 1.5 : 1) * 50}.00`
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
