import type { ReactNode } from "react"

interface MetricsCardProps {
  title: string
  value: string | number
  icon: ReactNode
  color?: "green" | "red" | "orange" | "blue"
}

export function MetricsCard({ title, value, icon, color = "blue" }: MetricsCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case "green":
        return "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
      case "red":
        return "bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400"
      case "orange":
        return "bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400"
      default:
        return "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-full ${getColorClasses()}`}>{icon}</div>
      </div>
    </div>
  )
}
