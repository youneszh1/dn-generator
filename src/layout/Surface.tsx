import React from "react"
import { useTheme } from "next-themes"

// import { Card } from "@/components/ui/card"
import { MagicCard } from "@/components/ui/magic-card"
import { cn } from "@/lib/utils"

export type SurfaceProps = {
  className?: string
  children: React.ReactNode
  withPadding?: boolean
}

const Surface: React.FC<SurfaceProps> = ({ className, children, withPadding = true }) => {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const frameRing = isDark ? "ring-white/5" : "ring-black/5"

  return (
    // <Card className=" border-none bg-transparent p-0 shadow-none">
      <MagicCard
        className="p-0 rounded-2xl bg-transparent shadow-none"
        gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
      >
        <div
          className={cn(
            frameRing,
            withPadding ? "p-4 md:p-5" : "p-0",
            className
          )}
        >
          
          {children}
        </div>
        
      </MagicCard>
    // </Card>
  )
}

export default Surface
