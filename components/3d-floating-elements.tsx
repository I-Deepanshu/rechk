"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { BookOpen, PenTool, Search, FileText, Microscope, Calculator, Lightbulb, Target } from "lucide-react"

interface FloatingIconProps {
  position: { x: number; y: number }
  color: string
  icon: React.ComponentType<any>
  delay?: number
  size?: number
}

function FloatingIcon({ position, color, icon: Icon, delay = 0, size = 40 }: FloatingIconProps) {
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      setAnimationPhase((elapsed + delay * 100) * 0.001)
      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [delay])

  const floatY = Math.sin(animationPhase) * 15
  const rotate = Math.sin(animationPhase * 0.5) * 10

  return (
    <div
      className="absolute opacity-20 pointer-events-none transition-transform duration-75"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) translateY(${floatY}px) rotate(${rotate}deg)`,
      }}
    >
      <div
        className="rounded-full p-3 shadow-lg"
        style={{
          backgroundColor: color,
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        <Icon className="w-full h-full text-white" />
      </div>
    </div>
  )
}

export function FloatingElements3D() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const researchIcons = [
    { icon: BookOpen, color: "#3b82f6", position: { x: 15, y: 25 }, delay: 0 },
    { icon: PenTool, color: "#1e40af", position: { x: 85, y: 35 }, delay: 2 },
    { icon: Search, color: "#60a5fa", position: { x: 25, y: 75 }, delay: 4 },
    { icon: FileText, color: "#93c5fd", position: { x: 75, y: 65 }, delay: 6 },
    { icon: Microscope, color: "#2563eb", position: { x: 50, y: 15 }, delay: 8 },
    { icon: Calculator, color: "#dbeafe", position: { x: 10, y: 60 }, delay: 10 },
    { icon: Lightbulb, color: "#bfdbfe", position: { x: 90, y: 80 }, delay: 12 },
    { icon: Target, color: "#1d4ed8", position: { x: 65, y: 25 }, delay: 14 },
  ]

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {researchIcons.map((item, index) => (
        <FloatingIcon
          key={index}
          position={item.position}
          color={item.color}
          icon={item.icon}
          delay={item.delay}
          size={50}
        />
      ))}
    </div>
  )
}
