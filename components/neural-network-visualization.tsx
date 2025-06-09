"use client"

import { useEffect, useState, useRef } from "react"

interface NeuralNetworkProps {
  plagiarismScore: number
  aiScore: number
  qualityScore: number
  predictedTier: string
}

interface Node {
  x: number
  y: number
  value: number
  label: string
  color: string
  active: boolean
}

interface Connection {
  from: Node
  to: Node
  weight: number
  active: boolean
}

export function NeuralNetworkVisualization({
  plagiarismScore,
  aiScore,
  qualityScore,
  predictedTier,
}: NeuralNetworkProps) {
  const [mounted, setMounted] = useState(false)
  const [animationPhase, setAnimationPhase] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    setMounted(true)

    const animate = () => {
      setAnimationPhase((prev) => (prev + 0.02) % (Math.PI * 2))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!mounted || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    const width = rect.width
    const height = rect.height

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Define network structure
    const inputLayer: Node[] = [
      { x: 80, y: height * 0.2, value: plagiarismScore, label: "Plagiarism", color: "#EF4444", active: true },
      { x: 80, y: height * 0.4, value: aiScore, label: "AI Content", color: "#8B5CF6", active: true },
      { x: 80, y: height * 0.6, value: qualityScore, label: "Quality", color: "#10B981", active: true },
      { x: 80, y: height * 0.8, value: 85, label: "Structure", color: "#3B82F6", active: true },
    ]

    const hiddenLayer1: Node[] = [
      { x: width * 0.35, y: height * 0.25, value: 0, label: "H1", color: "#6366F1", active: false },
      { x: width * 0.35, y: height * 0.45, value: 0, label: "H2", color: "#6366F1", active: false },
      { x: width * 0.35, y: height * 0.65, value: 0, label: "H3", color: "#6366F1", active: false },
    ]

    const hiddenLayer2: Node[] = [
      { x: width * 0.65, y: height * 0.3, value: 0, label: "H4", color: "#8B5CF6", active: false },
      { x: width * 0.65, y: height * 0.6, value: 0, label: "H5", color: "#8B5CF6", active: false },
    ]

    const outputLayer: Node[] = [
      {
        x: width - 80,
        y: height * 0.5,
        value: qualityScore,
        label: `${predictedTier} Prediction`,
        color: "#059669",
        active: true,
      },
    ]

    // Calculate hidden layer values based on inputs
    hiddenLayer1.forEach((node, i) => {
      node.value = inputLayer.reduce((sum, input) => sum + input.value * 0.25, 0) + Math.sin(animationPhase + i) * 10
      node.active = node.value > 30
    })

    hiddenLayer2.forEach((node, i) => {
      node.value = hiddenLayer1.reduce((sum, hidden) => sum + hidden.value * 0.33, 0) + Math.cos(animationPhase + i) * 8
      node.active = node.value > 40
    })

    // Create connections
    const connections: Connection[] = []

    // Input to hidden layer 1
    inputLayer.forEach((input) => {
      hiddenLayer1.forEach((hidden) => {
        connections.push({
          from: input,
          to: hidden,
          weight: Math.random() * 0.8 + 0.2,
          active: input.active && hidden.active,
        })
      })
    })

    // Hidden layer 1 to hidden layer 2
    hiddenLayer1.forEach((hidden1) => {
      hiddenLayer2.forEach((hidden2) => {
        connections.push({
          from: hidden1,
          to: hidden2,
          weight: Math.random() * 0.8 + 0.2,
          active: hidden1.active && hidden2.active,
        })
      })
    })

    // Hidden layer 2 to output
    hiddenLayer2.forEach((hidden) => {
      outputLayer.forEach((output) => {
        connections.push({
          from: hidden,
          to: output,
          weight: Math.random() * 0.8 + 0.2,
          active: hidden.active && output.active,
        })
      })
    })

    // Draw connections
    connections.forEach((conn) => {
      ctx.beginPath()
      ctx.moveTo(conn.from.x, conn.from.y)
      ctx.lineTo(conn.to.x, conn.to.y)

      if (conn.active) {
        ctx.strokeStyle = `rgba(59, 130, 246, ${conn.weight * 0.8})`
        ctx.lineWidth = 2 + Math.sin(animationPhase) * 0.5
      } else {
        ctx.strokeStyle = "rgba(148, 163, 184, 0.3)"
        ctx.lineWidth = 1
      }

      ctx.stroke()
    })

    // Draw nodes
    const drawNodes = (nodes: Node[]) => {
      nodes.forEach((node) => {
        const radius = 15 + (node.active ? Math.sin(animationPhase) * 3 : 0)

        // Node circle
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = node.active ? node.color : "#E2E8F0"
        ctx.fill()

        // Node border
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.strokeStyle = node.active ? "#FFFFFF" : "#CBD5E1"
        ctx.lineWidth = 2
        ctx.stroke()

        // Node value (for input and output)
        if (node.active && (inputLayer.includes(node) || outputLayer.includes(node))) {
          ctx.fillStyle = "#FFFFFF"
          ctx.font = "bold 10px Inter"
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText(Math.round(node.value).toString(), node.x, node.y)
        }
      })
    }

    drawNodes(inputLayer)
    drawNodes(hiddenLayer1)
    drawNodes(hiddenLayer2)
    drawNodes(outputLayer)

    // Draw labels
    const drawLabels = (nodes: Node[]) => {
      nodes.forEach((node) => {
        ctx.fillStyle = "#475569"
        ctx.font = "12px Inter"
        ctx.textAlign = "center"
        ctx.textBaseline = "top"
        ctx.fillText(node.label, node.x, node.y + 25)
      })
    }

    drawLabels(inputLayer)
    drawLabels(outputLayer)

    // Draw layer labels
    ctx.fillStyle = "#64748B"
    ctx.font = "bold 14px Inter"
    ctx.textAlign = "center"

    ctx.fillText("Input Layer", 80, 30)
    ctx.fillText("Hidden Layers", width * 0.5, 30)
    ctx.fillText("Output", width - 80, 30)
  }, [mounted, animationPhase, plagiarismScore, aiScore, qualityScore, predictedTier])

  if (!mounted) {
    return (
      <div className="w-full h-96 bg-gradient-to-br from-slate-100 to-blue-100 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg font-semibold text-slate-700">Loading Neural Network Analysis</div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-96 bg-gradient-to-br from-slate-100 to-blue-100 rounded-xl overflow-hidden relative border border-slate-200 shadow-lg">
      <canvas ref={canvasRef} className="w-full h-full" style={{ width: "100%", height: "100%" }} />

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 rounded-lg p-3 shadow-lg border border-slate-200">
        <div className="text-xs font-semibold text-slate-700 mb-2">Neural Network Analysis</div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-slate-600">Active Connection</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <span className="text-slate-600">Inactive Node</span>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="absolute top-4 left-4 bg-white/90 rounded-lg p-3 shadow-lg border border-slate-200">
        <div className="text-xs font-semibold text-slate-700 mb-2">Analysis Flow</div>
        <div className="space-y-1 text-xs text-slate-600">
          <div>Input → Processing → Prediction</div>
          <div>Real-time neural activation</div>
        </div>
      </div>
    </div>
  )
}
