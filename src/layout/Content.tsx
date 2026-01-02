import React from "react"

import { Input } from "@/components/ui/input"
import Surface from "@/layout/Surface"

type ContentShellProps = {
  children: React.ReactNode
}

const ContentShell: React.FC<ContentShellProps> = ({ children }) => {
  return (
    <Surface className="h-screen min-h-[60vh]">
      {/* <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">Generator</p>
          <h1 className="text-2xl font-semibold text-foreground md:text-3xl">
            Domain name ideas
          </h1>
        </div>
        <div className="flex w-full flex-col gap-2 md:w-80">
          <label className="text-xs uppercase tracking-[0.15em] text-foreground/60">
            Quick search
          </label>
          <Input
            type="search"
            placeholder="Search for .com ideas..."
            className="h-11 rounded-xl border border-border bg-transparent text-foreground placeholder:text-foreground/40"
          />
        </div>
      </div> */}
      <div className="h-full  rounded-xl border border-dashed border-border/80 p-4 text-sm text-foreground/70">
        {children}
      </div>

    </Surface>
  )
}

export default ContentShell
