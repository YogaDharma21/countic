"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-border/60">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-md border border-foreground/20 bg-foreground text-background font-mono text-xs font-bold">
                C
              </div>
              <span className="font-mono text-base font-extrabold tracking-wider text-foreground">
                COUNTIC
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Monochrome high-performance Point of Sale architecture for cafes, kitchens, and retail terminals.
            </p>
            <div className="pt-2">
              <Badge variant="outline" className="font-mono text-[10px] uppercase gap-1.5 border-border">
                <span className="size-1.5 rounded-full bg-foreground" />
                <span>All Systems Operational</span>
              </Badge>
            </div>
          </div>

          {/* Col 2: Product */}
          <div className="space-y-3 font-mono text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider block">Product</span>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#demo" className="hover:text-foreground transition-colors">POS Terminal</a></li>
              <li><a href="#demo" className="hover:text-foreground transition-colors">Kitchen Display Sync</a></li>
              <li><a href="#demo" className="hover:text-foreground transition-colors">Inventory Control</a></li>
              <li><a href="#demo" className="hover:text-foreground transition-colors">Sales Reports</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="space-y-3 font-mono text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider block">Resources</span>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">System Architecture</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing Plans</a></li>
              <li><a href="#faq" className="hover:text-foreground transition-colors">Hardware Compatibility</a></li>
              <li><a href="#faq" className="hover:text-foreground transition-colors">Offline Mode Specs</a></li>
            </ul>
          </div>

          {/* Col 4: Platform */}
          <div className="space-y-3 font-mono text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider block">Platform</span>
            <ul className="space-y-2 text-muted-foreground">
              <li><span className="text-foreground">Countic POS v2.0</span></li>
              <li><span>Next.js 16 • React 19 • Tailwind 4</span></li>
              <li><span>Monochrome Design System</span></li>
              <li><span>Base-UI / Shadcn Components</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} Countic Systems Inc. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <span className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
