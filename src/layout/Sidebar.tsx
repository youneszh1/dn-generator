import React, { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { FiChevronRight, FiGlobe, FiGrid, FiSearch, FiX } from "react-icons/fi"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Surface from "@/layout/Surface"
import { cn } from "@/lib/utils"
import { BorderBeam } from "@/components/ui/border-beam"

type NavItem = {
  label: string
  helper?: string
  icon: React.ReactNode
  href: string
}

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
  isMobile: boolean
}

const navItems: NavItem[] = [
  { label: "Home", icon: <FiGrid className="h-4 w-4" />, href: "/" },
  { label: "Domain Generators", icon: <FiGlobe className="h-4 w-4" />, href: "/generators" },
]

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isMobile }) => {
  const transitionMs = 300
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isVisible, setIsVisible] = useState(false)
  const openTimer = useRef<number | null>(null)
  const closeTimer = useRef<number | null>(null)
  const previousOverflow = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (!isMobile) return

    if (isOpen) {
      previousOverflow.current = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = previousOverflow.current ?? ""
      }
    }

    document.body.style.overflow = previousOverflow.current ?? ""
  }, [isOpen, isMobile])

  useEffect(() => {
    if (openTimer.current) {
      clearTimeout(openTimer.current)
      openTimer.current = null
    }
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }

    if (isOpen) {
      setShouldRender(true)
      setIsVisible(false)
      openTimer.current = window.setTimeout(() => setIsVisible(true), 20)
    } else {
      setIsVisible(false)
      closeTimer.current = window.setTimeout(() => setShouldRender(false), transitionMs)
    }

    return () => {
      if (openTimer.current) {
        clearTimeout(openTimer.current)
        openTimer.current = null
      }
      if (closeTimer.current) {
        clearTimeout(closeTimer.current)
        closeTimer.current = null
      }
    }
  }, [isOpen, transitionMs])

  const content = (
    <Surface className={cn(isMobile ? "h-[calc(100vh-3rem)]" : "h-screen", "overflow-y-auto")} withPadding>
      <div className="flex h-full flex-col gap-4">
        {isMobile ? (
          <div className="pb-2">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-foreground text-sm font-semibold uppercase text-background">
                  <BorderBeam duration={8} size={100} colorFrom="#262626" colorTo="#9c40ff" />
                  <span className="relative z-10">DN</span>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs uppercase tracking-[0.24em] text-foreground/60">Domain Lab</span>
                  <span className="text-lg font-semibold text-foreground">Generator Studio</span>
                </div>
              </div>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={onClose}
                aria-label="Close sidebar"
                className="h-9 w-9 rounded-full border border-border cursor-pointer hover:border-foreground"
              >
                <FiX className="h-4 w-4" />
              </Button>
            </div>
            <div className="h-px w-full bg-border/70" />
          </div>
        ) : null}

        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">Workspace</p>
          <p className="text-sm font-semibold text-foreground">Navigation</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.18em] text-foreground/60">Search</label>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
            <Input
              type="search"
              placeholder="Find a section..."
              className="h-10 w-full rounded-lg pl-10 text-sm"
            />
          </div>
        </div>

        <div className="space-y-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={isMobile ? onClose : undefined}
              className={cn(
                "group flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors",
                "hover:border-border hover:bg-foreground/5"
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground/5 text-foreground">
                {item.icon}
              </span>
              <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
              <div className="flex items-center gap-2">
                {item.helper ? (
                  <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-foreground/70">
                    {item.helper}
                  </span>
                ) : null}
                <FiChevronRight className="h-4 w-4 text-foreground/40 transition group-hover:translate-x-0.5 group-hover:text-foreground/70" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-2 border-t border-border/70 pt-3 text-xs text-foreground/60">
          <p className="font-medium text-foreground">Need inspiration?</p>
          <p className="text-foreground/60">Try searching or check Domain Ideas.</p>
        </div>
      </div>
    </Surface>
  )

  if (isMobile) {
    return shouldRender ? (
      <div
        className={cn(
          "fixed inset-0 z-40 flex items-start justify-start px-4 py-6 backdrop-blur-sm transition-opacity duration-300",
          isVisible ? "bg-black/50 opacity-100" : "bg-black/50 opacity-0"
        )}
        onClick={isVisible ? onClose : undefined}
      >
        <div
          className={cn(
            "w-full max-w-xs transform rounded-xl bg-transparent transition-transform duration-300 ease-out will-change-transform",
            isVisible ? "translate-x-0" : "-translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {content}
        </div>
      </div>
    ) : null
  }

  return <div className="h-full w-full md:w-64 md:shrink-0">{content}</div>
}

export default Sidebar
