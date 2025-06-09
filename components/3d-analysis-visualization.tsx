"use client"

import { useEffect, useState, useRef } from "react"

interface DataVisualizationProps {
  plagiarismScore: number
  aiScore: number
  qualityScore: number
}

interface Point3D {
  x: number
  y: number
  z: number
}

interface DataPoint {
  position: Point3D
  color: string
  scale: number
  label: string
  value: number
}

function project3DTo2D(point: Point3D, width: number, height: number, rotationX: number, rotationY: number) {
  // Apply rotation
  const cosX = Math.cos(rotationX)
  const sinX = Math.sin(rotationX)
  const cosY = Math.cos(rotationY)
  const sinY = Math.sin(rotationY)

  // Rotate around Y axis
  const x1 = point.x * cosY - point.z * sinY
  const z1 = point.x * sinY + point.z * cosY

  // Rotate around X axis
  const y2 = point.y * cosX - z1 * sinX
  const z2 = point.y * sinX + z1 * cosX

  // Project to 2D with perspective
  const perspective = 300
  const scale = perspective / (perspective + z2)

  return {
    x: (x1 * scale + 1) * width * 0.5,
    y: (y2 * scale + 1) * height * 0.5,
    scale: scale,
  }
}

export function Analysis3DVisualization({ plagiarismScore, aiScore, qualityScore }: DataVisualizationProps) {
  const [mounted, setMounted] = useState(false)
  const [rotation, setRotation] = useState({ x: 0.2, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    setMounted(true)

    const animate = () => {
      setRotation((prev) => ({
        x: prev.x,
        y: prev.y + 0.005, // Slow rotation
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const getColor = (score: number) => {
    if (score < 30) return "#10B981" // Green
    if (score < 70) return "#F59E0B" // Yellow
    return "#EF4444" // Red
  }

  const getQualityColor = (score: number) => {
    if (score > 70) return "#10B981" // Green
    if (score > 40) return "#F59E0B" // Yellow
    return "#EF4444" // Red
  }

  if (!mounted) {
    return (
      <div className="w-full h-96 bg-gradient-to-br from-slate-100 to-blue-100 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg font-semibold text-slate-700">Loading 3D Analysis Visualization</div>
        </div>
      </div>
    )
  }

  // Define data points in 3D space (first quadrant)
  const dataPoints: DataPoint[] = [
    {
      position: { x: 0.5, y: 0.5, z: 0.5 },
      color: getColor(plagiarismScore),
      scale: 0.5 + (plagiarismScore / 100) * 0.8,
      label: `Plagiarism: ${plagiarismScore.toFixed(1)}%`,
      value: plagiarismScore,
    },
    {
      position: { x: -0.5, y: 0.5, z: 0.5 },
      color: getColor(aiScore),
      scale: 0.5 + (aiScore / 100) * 0.8,
      label: `AI Content: ${aiScore.toFixed(1)}%`,
      value: aiScore,
    },
    {
      position: { x: 0, y: -0.5, z: 0.5 },
      color: getQualityColor(qualityScore),
      scale: 0.5 + (qualityScore / 100) * 0.8,
      label: `Quality: ${qualityScore.toFixed(1)}%`,
      value: qualityScore,
    },
  ]

  const width = 400
  const height = 400

  // Project 3D points to 2D
  const projectedPoints = dataPoints.map((point) => ({
    ...point,
    projected: project3DTo2D(point.position, width, height, rotation.x, rotation.y),
  }))

  // Sort by z-depth for proper rendering order
  projectedPoints.sort((a, b) => a.projected.scale - b.projected.scale)

  return (
    <div className="w-full h-96 bg-gradient-to-br from-slate-100 to-blue-100 rounded-xl overflow-hidden relative border border-slate-200 shadow-lg">
      <div ref={containerRef} className="relative w-full h-full">
        {/* 3D Grid Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          <defs>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#64748b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {Array.from({ length: 5 }).map((_, i) => {
            const offset = (i / 4) * width
            return (
              <g key={i}>
                <line
                  x1={offset}
                  y1={0}
                  x2={offset}
                  y2={height}
                  stroke="url(#gridGradient)"
                  strokeWidth="1"
                  opacity="0.3"
                />
                <line
                  x1={0}
                  y1={offset}
                  x2={width}
                  y2={offset}
                  stroke="url(#gridGradient)"
                  strokeWidth="1"
                  opacity="0.3"
                />
              </g>
            )
          })}

          {/* Axis lines */}
          <line x1={width / 2} y1={0} x2={width / 2} y2={height} stroke="#3b82f6" strokeWidth="2" opacity="0.6" />
          <line x1={0} y1={height / 2} x2={width} y2={height / 2} stroke="#3b82f6" strokeWidth="2" opacity="0.6" />
        </svg>

        {/* Data Points */}
        {projectedPoints.map((point, index) => {
          const size = point.scale * 60 * point.projected.scale
          const opacity = 0.7 + point.projected.scale * 0.3

          return (
            <div
              key={index}
              className="absolute flex flex-col items-center transition-all duration-300"
              style={{
                left: `${point.projected.x}px`,
                top: `${point.projected.y}px`,
                transform: `translate(-50%, -50%) scale(${point.projected.scale})`,
                zIndex: Math.floor(point.projected.scale * 100),
              }}
            >
              {/* Data sphere */}
              <div
                className="rounded-full border-2 border-white shadow-lg"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: point.color,
                  opacity: opacity,
                  boxShadow: `0 0 20px ${point.color}40, 0 4px 15px rgba(0,0,0,0.2)`,
                }}
              />

              {/* Label */}
              <div
                className="mt-2 text-xs font-semibold text-slate-700 text-center whitespace-nowrap bg-white/90 px-2 py-1 rounded-full shadow-sm border border-slate-200"
                style={{ opacity: opacity }}
              >
                {point.label}
              </div>

              {/* Value indicator */}
              <div
                className="mt-1 text-xs font-bold text-white bg-slate-800/80 px-2 py-0.5 rounded-full"
                style={{ opacity: opacity }}
              >
                {point.value.toFixed(1)}
              </div>
            </div>
          )
        })}

        {/* Axis Labels */}
        <div className="absolute bottom-4 left-4 text-sm font-semibold text-slate-600 bg-white/80 px-2 py-1 rounded">
          X: Plagiarism
        </div>
        <div className="absolute top-4 right-4 text-sm font-semibold text-slate-600 bg-white/80 px-2 py-1 rounded">
          Y: AI Content
        </div>
        <div className="absolute top-4 left-4 text-sm font-semibold text-slate-600 bg-white/80 px-2 py-1 rounded">
          Z: Quality
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 rounded-lg p-3 shadow-lg border border-slate-200">
          <div className="text-xs font-semibold text-slate-700 mb-2">Score Ranges</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-slate-600">Good (0-30%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-slate-600">Moderate (30-70%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-slate-600">High (70-100%)</span>
            </div>
          </div>
        </div>

        {/* Interactive hint */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xs text-slate-500 bg-white/80 px-3 py-1 rounded-full">
          3D Analysis Visualization - First Quadrant View
        </div>
      </div>
    </div>
  )
}
