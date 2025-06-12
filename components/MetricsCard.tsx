import type React from "react"

interface MetricsCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color?: "blue" | "green" | "purple" | "orange" | "red"
}

export function MetricsCard({ title, value, icon, color = "blue" }: MetricsCardProps) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    purple: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    orange: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    red: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  }

  const iconColorMap = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
    orange: "text-orange-600 dark:text-orange-400",
    red: "text-red-600 dark:text-red-400",
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between">
        <div>
          <h2 className="text-gray-500 dark:text-gray-400 text-sm">{title}</h2>
          <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorMap[color]} flex items-center justify-center`}>
          <span className={`${iconColorMap[color]}`}>{icon}</span>
        </div>
      </div>
    </div>
  )
}
