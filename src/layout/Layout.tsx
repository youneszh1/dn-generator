import React, { useEffect, useMemo, useState } from "react"
import { ThemeProvider } from "next-themes"
import { Outlet } from "react-router-dom"

import ContentShell from "@/layout/ContentShell"
import Navbar from "@/layout/Navbar"
import Sidebar from "@/layout/Sidebar"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

const LayoutChrome: React.FC = () => {
  const isMobile = useIsMobile()
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false)

  useEffect(() => {
    if (isMobile === null) return
    setSidebarOpen(!isMobile)
  }, [isMobile])

  const shellPadding = useMemo(() => "px-4 py-6 md:px-6 lg:px-8", [])

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors">
      <div className={cn("mx-auto flex min-h-screen max-w-12xl flex-col gap-4", shellPadding)}>
        <Navbar isMobile={!!isMobile} onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        <div className="flex flex-1 flex-col gap-4 md:flex-row">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} isMobile={!!isMobile} />
          <div className="flex-1">
            <ContentShell>
              <Outlet />
            </ContentShell>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <LayoutChrome />
    </ThemeProvider>
  )
}
