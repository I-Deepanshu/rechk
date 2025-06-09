"use client"

import { useEffect, useRef } from "react"
import Chart from "chart.js/auto"

interface DonutChartProps {
  data: {
    labels: string[]
    datasets: {
      data: number[]
      backgroundColor: string[] | string
      borderColor: string[] | string
      borderWidth: number
    }[]
  }
}

export function DonutChart({ data }: DonutChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    // Destroy existing chart instance to prevent memory leaks
    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d")

      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: "doughnut",
          data: data,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "60%",
            radius: "90%",
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  usePointStyle: true,
                  pointStyle: "circle",
                  padding: 15,
                  font: {
                    family: "'Inter', sans-serif",
                    size: 12,
                  },
                },
              },
              tooltip: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                titleFont: {
                  family: "'Inter', sans-serif",
                  size: 14,
                },
                bodyFont: {
                  family: "'Inter', sans-serif",
                  size: 13,
                },
                padding: 10,
                cornerRadius: 4,
                callbacks: {
                  label: (context) => {
                    const label = context.label || ""
                    const value = (context.raw as number) || 0
                    const total = (context.chart.data.datasets[0].data as number[]).reduce((a, b) => a + b, 0)
                    const percentage = Math.round((value / total) * 100)
                    return `${label}: ${value} (${percentage}%)`
                  },
                },
              },
            },
            animation: {
              animateScale: true,
              animateRotate: true,
              duration: 1500,
              easing: "easeOutQuart",
            },
          },
        })
      }
    }

    // Cleanup function
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [data])

  return (
    <div className="w-full h-full">
      <canvas ref={chartRef}></canvas>
    </div>
  )
}
