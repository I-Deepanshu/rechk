"use client"

import { useEffect, useState } from "react"

export function Hero3DScene() {
  const [mounted, setMounted] = useState(false)
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    setMounted(true)

    const interval = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % 360)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            RECHK
          </div>
          <div className="text-lg text-slate-600">AI-Powered Research Analysis</div>
        </div>
      </div>
    )
  }

  const floatY = Math.sin(animationPhase * 0.02) * 5
  const rotateY = Math.sin(animationPhase * 0.01) * 10

  return (
    <div className="w-full h-96 relative bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-center transform transition-transform duration-100"
          style={{
            transform: `translateY(${floatY}px) rotateY(${rotateY}deg)`,
          }}
        >
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-4">
            RECHK
          </div>
          <div className="text-lg text-slate-300">AI-Powered Research Analysis</div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 transform hover:scale-105 transition-transform">
              <div className="h-6 w-6 mx-auto mb-2 bg-blue-400 rounded"></div>
              <div>Paper Analysis</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 transform hover:scale-105 transition-transform">
              <div className="h-6 w-6 mx-auto mb-2 bg-green-400 rounded"></div>
              <div>Plagiarism Check</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 transform hover:scale-105 transition-transform">
              <div className="h-6 w-6 mx-auto mb-2 bg-purple-400 rounded"></div>
              <div>AI Detection</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 transform hover:scale-105 transition-transform">
              <div className="h-6 w-6 mx-auto mb-2 bg-yellow-400 rounded"></div>
              <div>Quality Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
