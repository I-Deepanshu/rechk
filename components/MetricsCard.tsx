import type React from "react"

interface MetricsCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color?: "blue" | "green" | "purple" | "orange" | "red"
}

export function MetricsCard({ title, value, icon, color = "blue" }: MetricsCardProps) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    purple: "bg-purple-100 text-purple-800",
    orange: "bg-orange-100 text-orange-800",
    red: "bg-red-100 text-red-800",
  }

  const iconColorMap = {
    blue: "text-blue-600",
    green: "text-green-600",
    purple: "text-purple-600",
    orange: "text-orange-600",
    red: "text-red-600",
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between">
        <div>
          <h2 className="text-gray-500 text-sm">{title}</h2>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorMap[color]} flex items-center justify-center`}>
          <span className={`${iconColorMap[color]}`}>{icon}</span>
        </div>
      </div>
    </div>
  )
}
