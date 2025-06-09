"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface ParallaxSectionProps {
  children: ReactNode
  backgroundImage?: string
  speed?: number
  className?: string
  height?: string
}

export function ParallaxSection({
  children,
  backgroundImage,
  speed = 0.5,
  className = "",
  height = "100vh",
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || typeof window === "undefined") return

    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (containerRef.current && backgroundRef.current) {
            const rect = containerRef.current.getBoundingClientRect()
            const scrolled = window.pageYOffset
            const elementTop = rect.top + scrolled
            const yPos = -(scrolled - elementTop) * speed

            backgroundRef.current.style.transform = `translate3d(0, ${yPos}px, 0)`
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [speed, mounted])

  if (!mounted) {
    return (
      <div className={`parallax-container ${className}`} style={{ minHeight: height }}>
        <div className="parallax-content relative z-10 min-h-full">{children}</div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={`parallax-container ${className}`} style={{ minHeight: height }}>
      {backgroundImage && (
        <div
          ref={backgroundRef}
          className="parallax-element"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            height: "120%",
            top: "-10%",
            position: "absolute",
            left: 0,
            right: 0,
          }}
        />
      )}
      <div className="parallax-content relative z-10 min-h-full">{children}</div>
    </div>
  )
}
