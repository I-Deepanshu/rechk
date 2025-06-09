"use client"

import { useEffect, useState } from "react"
import { FileText, Shield, BarChart2, Award } from "lucide-react"

export function AnimatedHero() {
  const [mounted, setMounted] = useState(false)
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    setMounted(true)

    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      setAnimationPhase(elapsed * 0.001)
      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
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

  const floatY = Math.sin(animationPhase) * 8
  const rotateY = Math.sin(animationPhase * 0.5) * 5

  const features = [
    { icon: FileText, label: "Paper Analysis", color: "text-blue-400", delay: 0 },
    { icon: Shield, label: "Plagiarism Check", color: "text-green-400", delay: 1 },
    { icon: BarChart2, label: "AI Detection", color: "text-purple-400", delay: 2 },
    { icon: Award, label: "Quality Score", color: "text-yellow-400", delay: 3 },
  ]

  return (
    <div className="w-full h-96 relative bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-center transition-transform duration-100"
          style={{
            transform: `translateY(${floatY}px) perspective(1000px) rotateY(${rotateY}deg)`,
          }}
        >
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-4">
            RECHK
          </div>
          <div className="text-lg text-slate-300 mb-6">AI-Powered Research Analysis</div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            {features.map((feature, index) => {
              const Icon = feature.icon
              const featureFloat = Math.sin(animationPhase + feature.delay) * 3
              const featureScale = 1 + Math.sin(animationPhase * 2 + feature.delay) * 0.05

              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-3 transition-transform duration-100"
                  style={{
                    transform: `translateY(${featureFloat}px) scale(${featureScale})`,
                  }}
                >
                  <Icon className={`h-6 w-6 mx-auto mb-2 ${feature.color}`} />
                  <div>{feature.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
