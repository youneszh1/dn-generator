import React, { useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useTheme } from "next-themes"
import { FiMoon, FiSun } from "react-icons/fi"

import { Button } from "@/components/ui/button"

type Burst = {
  id: number
  x: number
  y: number
  size: number
  color: string
  mode: React.CSSProperties["mixBlendMode"]
}

const ThemeToggleButton: React.FC = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [burst, setBurst] = useState<Burst | null>(null)
  const [burstActive, setBurstActive] = useState(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)

  const duration = 620
  const easing = "cubic-bezier(0.16, 1, 0.3, 1)"

  useEffect(() => setMounted(true), [])

  const isDark = theme === "dark"
  const icon = isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />

  const handleToggle = () => {
    const next = isDark ? "light" : "dark"
    const targetColor = next === "dark" ? "oklch(0.145 0 0)" : "oklch(1 0 0)"
    const blendMode = next === "dark" ? "multiply" : "screen"

    const rect = buttonRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    const size = Math.hypot(window.innerWidth, window.innerHeight) * 2

    const payload: Burst = { id: Date.now(), x, y, size, color: targetColor, mode: blendMode }
    setBurst(payload)

    requestAnimationFrame(() => setBurstActive(true))

    setTimeout(() => setTheme(next), 120)

    setTimeout(() => setBurstActive(false), duration)
    setTimeout(() => setBurst(null), duration + 140)
  }

  const burstOverlay = useMemo(() => {
    if (!mounted || !burst) return null

    const style: React.CSSProperties = {
      width: burst.size,
      height: burst.size,
      left: burst.x,
      top: burst.y,
      transform: `translate(-50%, -50%) scale(${burstActive ? 1 : 0.001})`,
      transition: `transform ${duration}ms ${easing}, opacity ${duration}ms ${easing}`,
      background: burst.color,
      opacity: burstActive ? 0.38 : 0,
      mixBlendMode: burst.mode,
    }

    return createPortal(
      <div
        className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full will-change-transform"
        style={style}
      />,
      document.body
    )
  }, [burst, burstActive, duration, easing, mounted])

  return (
    <>
      <Button
        ref={buttonRef}
        type="button"
        size="icon"
        variant="ghost"
        onClick={handleToggle}
        className="h-10 w-10 rounded-full border border-b-black border-t-black dark:border-r-white dark:border-l-white hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer overflow-hidden"
        aria-label="Toggle theme"
      >
        {mounted ? icon : <FiSun className="h-5 w-5" />}
      </Button>
      {burstOverlay}
    </>
  )
}

export default ThemeToggleButton
