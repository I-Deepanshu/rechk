"use client"

import { useEffect, useRef } from "react"
import Chart from "chart.js/auto"

interface RadarChartProps {
  data: {
    labels: string[]
    datasets: {
      label: string
      data: number[]
      backgroundColor: string
      borderColor: string
      borderWidth: number
    }[]
  }
}

export function RadarChart({ data }: RadarChartProps) {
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
          type: "radar",
          data: data,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            elements: {
              line: {
                borderWidth: 2,
              },
              point: {
                radius: 3,
                hoverRadius: 5,
                hitRadius: 8,
              },
            },
            scales: {
              r: {
                min: 0,
                max: 100,
                beginAtZero: true,
                pointLabels: {
                  font: {
                    family: "'Inter', sans-serif",
                    size: 12,
                  },
                },
                ticks: {
                  font: {
                    size: 10,
                    family: "'Inter', sans-serif",
                  },
                  backdropColor: "rgba(255, 255, 255, 0.75)",
                  backdropPadding: 2,
                  stepSize: 20,
                  callback: (value) => `${value}%`,
                  display: true,
                },
                angleLines: {
                  color: "rgba(0, 0, 0, 0.1)",
                },
                grid: {
                  color: "rgba(0, 0, 0, 0.1)",
                },
              },
            },
            plugins: {
              legend: {
                position: "bottom",
                labels: {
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
                    const label = context.dataset.label || ""
                    const value = context.raw || 0
                    return `${label}: ${value}%`
                  },
                },
              },
            },
            animation: {
              duration: 1500,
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
