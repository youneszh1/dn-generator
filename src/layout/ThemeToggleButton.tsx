import React, { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { FiMoon, FiSun } from "react-icons/fi"

import { Button } from "@/components/ui/button"

const ThemeToggleButton: React.FC = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = theme === "dark"
  const icon = isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />

  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-10 w-10 rounded-full border border-b-black border-t-black dark:border-r-white dark:border-l-white hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer"
      aria-label="Toggle theme"
    >
      {mounted ? icon : <FiSun className="h-5 w-5" />}
    </Button>
  )
}

export default ThemeToggleButton
