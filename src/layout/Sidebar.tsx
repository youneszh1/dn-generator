import React from "react"
import { FiChevronRight, FiGlobe, FiGrid, FiSearch, FiX } from "react-icons/fi"

import { Button } from "@/components/ui/button"
import Surface from "@/layout/Surface"
import { cn } from "@/lib/utils"

type NavItem = {
  label: string
  helper?: string
  icon: React.ReactNode
}

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
  isMobile: boolean
}

const navItems: NavItem[] = [
  { label: "Overview", icon: <FiGrid className="h-4 w-4" /> },
  { label: "Domain Ideas", helper: "Live", icon: <FiGlobe className="h-4 w-4" /> },
  { label: "Search", helper: "Beta", icon: <FiSearch className="h-4 w-4" /> },
]

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isMobile }) => {
  const content = (
    <Surface className={cn(isMobile ? "h-[calc(100vh-3rem)]" : "h-screen", "overflow-y-auto")} withPadding>
      {isMobile ? (
        <div className="mb-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-foreground text-sm font-semibold uppercase text-background">
                DN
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
              className="h-9 w-9  rounded-full border cursor-pointer border-border hover:border-foreground"
            >
              <FiX className="h-4 w-4 " />
            </Button>
          </div>
          <div className="h-px w-full bg-border/70" />
        </div>
      ) : null}
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">Workspace</p>
          <p className="text-sm font-semibold text-foreground">Navigation</p>
        </div>
      </div>
      <div className="space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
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
              <FiChevronRight className="h-4 w-4 text-foreground/40 transition group-hover:translate-x-[2px] group-hover:text-foreground/70" />
            </div>
          </button>
        ))}
      </div>
    </Surface>
  )

  if (isMobile) {
    return isOpen ? (
      <div
        className="fixed inset-0 z-40 flex items-start justify-start bg-black/50 px-4 py-6 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="w-full max-w-xs"
          onClick={(e) => e.stopPropagation()}
        >
          {content}
        </div>
      </div>
    ) : null
  }

  return <div className="h-full w-full md:w-64 md:flex-shrink-0">{content}</div>
}

export default Sidebar
