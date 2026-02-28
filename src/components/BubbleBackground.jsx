"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useCallback, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

export function BubbleBackground({ className = "", children, interactive = false, transition = { stiffness: 100, damping: 20 } }) {
  const containerRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, transition)
  const springY = useSpring(mouseY, transition)

  const handleMouseMove = useCallback(
    (e) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      mouseX.set(e.clientX - centerX)
      mouseY.set(e.clientY - centerY)
    },
    [mouseX, mouseY],
  )

  useEffect(() => {
    if (!interactive) return
    const container = containerRef.current
    if (!container) return
    container.addEventListener("mousemove", handleMouseMove)
    return () => container.removeEventListener("mousemove", handleMouseMove)
  }, [interactive, handleMouseMove])

  const green = "34,197,94"
  const makeGradient = (opacity) => `radial-gradient(circle at center, rgba(${green}, ${opacity}) 0%, rgba(${green}, 0) 60%)`

  return (
    <div ref={containerRef} className={cn("fixed inset-0 overflow-hidden bg-black", className)}>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="bubble-goo">
            <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="20" />
            <feColorMatrix in="blur" mode="matrix" result="goo" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0" style={{ filter: "url(#bubble-goo) blur(60px)" }}>
        <motion.div
          className="absolute rounded-full"
          style={{ width: "70%", height: "70%", top: "15%", left: "15%", background: makeGradient(0.4) }}
          animate={{ y: [-40, 40, -40] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div className="absolute inset-0 flex items-center justify-center" style={{ transformOrigin: "calc(50% - 500px) center" }} animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          <div className="rounded-full" style={{ width: "80%", height: "80%", background: makeGradient(0.3) }} />
        </motion.div>

        <motion.div className="absolute inset-0 flex items-center justify-center" style={{ transformOrigin: "calc(50% + 400px) center" }} animate={{ rotate: -360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}>
          <div className="rounded-full" style={{ width: "60%", height: "60%", background: makeGradient(0.25) }} />
        </motion.div>

        {interactive && (
          <motion.div className="absolute rounded-full" style={{ width: "90%", height: "90%", background: makeGradient(0.35), x: springX, y: springY }} />
        )}
      </div>

      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  )
}

export default BubbleBackground
