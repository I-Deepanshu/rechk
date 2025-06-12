"use client"

import { useEffect, useRef, useState } from "react"

interface NeuralNetworkVisualizationProps {
  plagiarismScore: number
  aiScore: number
  qualityScore: number
  predictedTier: string
}

export function NeuralNetworkVisualization({
  plagiarismScore,
  aiScore,
  qualityScore,
  predictedTier,
}: NeuralNetworkVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const handleResize = () => {
      if (canvasRef.current) {
        const container = canvasRef.current.parentElement
        if (container) {
          setDimensions({
            width: container.clientWidth,
            height: container.clientHeight,
          })
        }
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (!canvasRef.current || dimensions.width === 0 || !isClient) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = dimensions.width
    canvas.height = dimensions.height

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Define network structure
    const inputNodes = [
      { label: "Plagiarism", value: plagiarismScore, color: "#8b5cf6" }, // Purple
      { label: "AI Content", value: aiScore, color: "#10b981" }, // Green
      { label: "Quality", value: qualityScore, color: "#10b981" }, // Green
      { label: "Structure", value: 85, color: "#3b82f6" }, // Blue
    ]

    const hiddenLayer1Nodes = [
      { x: 0, y: -80, active: true },
      { x: 0, y: 0, active: true },
      { x: 0, y: 80, active: true },
    ]

    const hiddenLayer2Nodes = [
      { x: 0, y: -40, active: false },
      { x: 0, y: 40, active: false },
    ]

    const outputNode = { label: `${predictedTier} Prediction`, value: qualityScore, color: "#10b981" } // Green

    // Calculate positions
    const margin = 80
    const inputX = margin
    const hiddenLayer1X = canvas.width * 0.4
    const hiddenLayer2X = canvas.width * 0.7
    const outputX = canvas.width - margin
    const inputSpacing = canvas.height / (inputNodes.length + 1)
    const centerY = canvas.height / 2

    // Draw connections
    ctx.lineWidth = 1
    ctx.strokeStyle = "rgba(100, 116, 139, 0.2)" // slate-500 with opacity

    // Draw connections from input to hidden layer 1
    inputNodes.forEach((_, i) => {
      const startX = inputX
      const startY = (i + 1) * inputSpacing

      hiddenLayer1Nodes.forEach((node) => {
        ctx.beginPath()
        ctx.moveTo(startX, startY)
        ctx.lineTo(hiddenLayer1X, centerY + node.y)
        ctx.stroke()
      })
    })

    // Draw connections from hidden layer 1 to hidden layer 2
    hiddenLayer1Nodes.forEach((node1) => {
      hiddenLayer2Nodes.forEach((node2) => {
        ctx.beginPath()
        ctx.moveTo(hiddenLayer1X, centerY + node1.y)
        ctx.lineTo(hiddenLayer2X, centerY + node2.y)
        ctx.stroke()
      })
    })

    // Draw connections from hidden layer 2 to output
    hiddenLayer2Nodes.forEach((node) => {
      ctx.beginPath()
      ctx.moveTo(hiddenLayer2X, centerY + node.y)
      ctx.lineTo(outputX, centerY)
      ctx.stroke()
    })

    // Draw nodes
    const drawNode = (
      x: number,
      y: number,
      radius: number,
      color: string,
      isActive = true,
      label?: string,
      value?: number,
    ) => {
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)

      if (isActive) {
        ctx.fillStyle = color
      } else {
        // For inactive nodes, use a lighter color
        ctx.fillStyle = "rgba(203, 213, 225, 0.3)" // slate-300 with opacity for light mode

        // Check if we're in dark mode by looking at the document's class
        if (isClient && document.documentElement.classList.contains("dark")) {
          ctx.fillStyle = "rgba(71, 85, 105, 0.3)" // slate-600 with opacity for dark mode
        }
      }

      ctx.fill()

      if (label) {
        ctx.font = "14px Inter, system-ui, sans-serif"
        ctx.fillStyle =
          isClient && document.documentElement.classList.contains("dark")
            ? "rgba(226, 232, 240, 0.8)" // slate-200 for dark mode
            : "rgba(71, 85, 105, 0.8)" // slate-600 for light mode
        ctx.textAlign = x < canvas.width / 2 ? "right" : "left"
        ctx.textBaseline = "middle"
        const textX = x < canvas.width / 2 ? x - 15 : x + 15
        ctx.fillText(label, textX, y)

        if (value !== undefined) {
          const valueText = typeof value === "number" ? Math.round(value).toString() : value
          ctx.font = "bold 16px Inter, system-ui, sans-serif"
          ctx.fillStyle = color
          const valueY = y - 25

          // Draw a small circle with the value
          ctx.beginPath()
          ctx.arc(x, y - 40, 15, 0, Math.PI * 2)
          ctx.fillStyle =
            isClient && document.documentElement.classList.contains("dark")
              ? "rgba(30, 41, 59, 0.7)" // slate-800 with opacity for dark mode
              : "rgba(255, 255, 255, 0.7)" // white with opacity for light mode
          ctx.fill()
          ctx.fillStyle = color
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText(valueText, x, y - 40)
        }
      }
    }

    // Draw input nodes
    inputNodes.forEach((node, i) => {
      drawNode(inputX, (i + 1) * inputSpacing, 12, node.color, true, node.label, node.value)
    })

    // Draw hidden layer 1 nodes
    hiddenLayer1Nodes.forEach((node) => {
      drawNode(hiddenLayer1X, centerY + node.y, 12, "#4f46e5", node.active) // Indigo-600
    })

    // Draw hidden layer 2 nodes
    hiddenLayer2Nodes.forEach((node) => {
      drawNode(hiddenLayer2X, centerY + node.y, 12, "#4f46e5", node.active)
    })

    // Draw output node
    drawNode(outputX, centerY, 12, outputNode.color, true, outputNode.label, outputNode.value)

    // Draw section labels
    ctx.font = "bold 16px Inter, system-ui, sans-serif"
    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(226, 232, 240, 0.8)" // slate-200 for dark mode
        : "rgba(71, 85, 105, 0.8)" // slate-600 for light mode
    ctx.textAlign = "center"
    ctx.fillText("Analysis Flow", inputX, 30)
    ctx.fillText("Hidden Layers", (hiddenLayer1X + hiddenLayer2X) / 2, 30)
    ctx.fillText("Output", outputX, 30)

    // Draw legend
    const legendY = canvas.height - 40
    ctx.font = "14px Inter, system-ui, sans-serif"
    ctx.textAlign = "left"
    ctx.textBaseline = "middle"

    // Active connection
    ctx.beginPath()
    ctx.arc(canvas.width - 180, legendY, 6, 0, Math.PI * 2)
    ctx.fillStyle = "#4f46e5" // Indigo-600
    ctx.fill()
    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(226, 232, 240, 0.8)" // slate-200 for dark mode
        : "rgba(71, 85, 105, 0.8)" // slate-600 for light mode
    ctx.fillText("Active Connection", canvas.width - 165, legendY)

    // Inactive node
    ctx.beginPath()
    ctx.arc(canvas.width - 180, legendY - 25, 6, 0, Math.PI * 2)
    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(71, 85, 105, 0.3)" // slate-600 with opacity for dark mode
        : "rgba(203, 213, 225, 0.3)" // slate-300 with opacity for light mode
    ctx.fill()
    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(226, 232, 240, 0.8)" // slate-200 for dark mode
        : "rgba(71, 85, 105, 0.8)" // slate-600 for light mode
    ctx.fillText("Inactive Node", canvas.width - 165, legendY - 25)

    // Draw analysis flow info box
    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(30, 41, 59, 0.7)" // slate-800 with opacity for dark mode
        : "rgba(255, 255, 255, 0.9)" // white with opacity for light mode
    ctx.strokeStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(71, 85, 105, 0.3)" // slate-600 with opacity for dark mode
        : "rgba(203, 213, 225, 0.5)" // slate-300 with opacity for light mode
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.roundRect(inputX - 40, 50, 200, 80, 8)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle =
      isClient && document.documentElement.classList.contains("dark")
        ? "rgba(226, 232, 240, 0.8)" // slate-200 for dark mode
        : "rgba(71, 85, 105, 0.8)" // slate-600 for light mode
    ctx.textAlign = "left"
    ctx.font = "bold 14px Inter, system-ui, sans-serif"
    ctx.fillText("Analysis Flow", inputX - 20, 75)
    ctx.font = "14px Inter, system-ui, sans-serif"
    ctx.fillText("Input → Processing → Prediction", inputX - 20, 100)
    ctx.fillText("Real-time neural activation", inputX - 20, 120)
  }, [dimensions, plagiarismScore, aiScore, qualityScore, predictedTier, isClient])

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4 w-full">
      <div className="h-[400px] w-full relative">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
    </div>
  )
}
