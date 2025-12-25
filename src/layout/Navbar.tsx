import React from "react"
import { FiMenu } from "react-icons/fi"

import { Button } from "@/components/ui/button"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import Surface from "@/layout/Surface"

type NavbarProps = {
  onToggleSidebar: () => void
  isMobile: boolean
}

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, isMobile }) => {

  return (
    <Surface>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isMobile ? (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={onToggleSidebar}
              aria-label="Toggle sidebar"
              className="h-10 w-10 rounded-full border border-border cursor-pointer"
            >
              <FiMenu className="h-5 w-5" />
            </Button>
          ) : null}
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-foreground text-sm font-semibold uppercase text-background">
            DN
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs uppercase tracking-[0.24em] text-foreground/60">
              Domain Lab
            </span>
            <span className="text-lg font-semibold text-foreground">Generator Studio</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <AnimatedThemeToggler className="h-10 w-10 grid place-items-center rounded-full border border-border bg-transparent text-foreground hover:bg-foreground/5 transition" />
        </div>
      </div>
    </Surface>
  )
}

export default Navbar
