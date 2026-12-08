"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, ArrowRight, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="flex size-9 items-center justify-center rounded-lg border border-foreground/20 bg-foreground text-background font-mono text-sm font-bold shadow-xs">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-base font-extrabold tracking-wider text-foreground">
              MINIPOS
            </span>
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              POS SYSTEM
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <button
            onClick={() => scrollToSection("demo")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Live Demo
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Capabilities
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
              title="Toggle theme (Press 'd')"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          )}

          {/* CTA */}
          <Button
            onClick={() => scrollToSection("demo")}
            size="sm"
            className="font-semibold text-xs tracking-wide uppercase shadow-xs gap-1.5 cursor-pointer"
          >
            <span>Launch POS</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
