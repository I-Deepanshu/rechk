"use client"

import { useRouter } from "next/navigation"
import { Upload } from "lucide-react"

export function UploadCard() {
  const router = useRouter()

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Upload Paper</h2>

      <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
        <div className="p-3 bg-blue-100 rounded-full text-blue-600 mb-4">
          <Upload className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-medium text-gray-900 mb-1">Upload a new paper</h3>
        <p className="text-xs text-gray-500 text-center mb-4">PDF format, max 50MB</p>
        <button
          onClick={() => router.push("/upload")}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Upload Paper
        </button>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Why analyze your paper?</h3>
        <ul className="space-y-2 text-xs text-gray-600">
          <li className="flex items-start gap-2">
            <svg
              className="h-4 w-4 text-green-500 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>Detect plagiarism and AI-generated content</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="h-4 w-4 text-green-500 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>Get detailed metrics on structure and content</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="h-4 w-4 text-green-500 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>Receive targeted recommendations for improvement</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="h-4 w-4 text-green-500 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>Increase chances of publication success</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
