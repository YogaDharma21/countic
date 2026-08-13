"use client"

import * as React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, WifiOff, Clock, ShieldCheck, UtensilsCrossed, BarChart4, Layers, Smartphone } from "lucide-react"

export function FeaturesGrid() {
  return (
    <section id="features" className="py-16 md:py-24 border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="font-mono text-xs uppercase tracking-widest mb-3 border-foreground/20 text-foreground">
            System Capabilities
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Engineered for Uncompromising Speed & Reliability
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Every feature in Countic is designed to reduce friction at counter checkout and eliminate operational bottlenecks in high-volume environments.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Sub-millisecond Order Entry (Span 2) */}
          <Card className="md:col-span-2 border-border/80 bg-card/60 hover:border-foreground/30 transition-colors shadow-xs">
            <CardHeader className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex size-10 items-center justify-center rounded-lg border border-foreground/20 bg-foreground text-background">
                  <Zap className="size-5" />
                </div>
                <Badge variant="outline" className="font-mono text-[10px] uppercase">
                  Performance First
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold font-mono">Lightning-Fast Order Entry</CardTitle>
              <CardDescription className="text-muted-foreground text-sm">
                Optimized tactile layouts for touchscreens and desktop keyboards. Process cash, card, and QR payments in under 3 seconds per ticket.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="p-4 rounded-lg border border-border bg-muted/30 font-mono text-xs space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-border/40">
                  <span className="text-muted-foreground">Keybinding Quick-Keys</span>
                  <span className="font-semibold text-foreground">[Enter] Cash • [Tab] Card • [Esc] Void</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average Checkout Speed</span>
                  <span className="font-bold text-foreground">1.8 Seconds</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Offline First Architecture */}
          <Card className="border-border/80 bg-card/60 hover:border-foreground/30 transition-colors shadow-xs">
            <CardHeader className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                  <WifiOff className="size-5" />
                </div>
                <Badge variant="outline" className="font-mono text-[10px] uppercase">
                  Zero Downtime
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold font-mono">Offline-First Engine</CardTitle>
              <CardDescription className="text-muted-foreground text-sm">
                Internet outages never stop your business. Sales store locally and sync seamlessly once connectivity restores.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="p-3 rounded-lg border border-border bg-muted/20 font-mono text-xs text-center text-muted-foreground">
                Local storage buffer: <strong className="text-foreground">50,000 Offline Orders</strong>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Kitchen Display Sync */}
          <Card className="border-border/80 bg-card/60 hover:border-foreground/30 transition-colors shadow-xs">
            <CardHeader className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                  <UtensilsCrossed className="size-5" />
                </div>
                <Badge variant="outline" className="font-mono text-[10px] uppercase">
                  Kitchen Sync
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold font-mono">Live Kitchen Queue</CardTitle>
              <CardDescription className="text-muted-foreground text-sm">
                Instant WebSocket synchronization between front-counter cashiers and back-of-house kitchen prep stations.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="p-3 rounded-lg border border-border bg-muted/20 font-mono text-xs text-center text-muted-foreground">
                Sync delay: <strong className="text-foreground">&lt; 12ms WebSocket push</strong>
              </div>
            </CardContent>
          </Card>

          {/* Card 4: Multi-Store Analytics (Span 2) */}
          <Card className="md:col-span-2 border-border/80 bg-card/60 hover:border-foreground/30 transition-colors shadow-xs">
            <CardHeader className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex size-10 items-center justify-center rounded-lg border border-foreground/20 bg-foreground text-background">
                  <BarChart4 className="size-5" />
                </div>
                <Badge variant="outline" className="font-mono text-[10px] uppercase">
                  Deep Intelligence
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold font-mono">Financial & Inventory Reports</CardTitle>
              <CardDescription className="text-muted-foreground text-sm">
                Track revenue, product velocity, category performance, staff cashier audit logs, and automated low-stock warnings in real time.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 rounded-lg border border-border bg-muted/30">
                  <span className="text-muted-foreground block text-[10px]">REVENUE AUDIT</span>
                  <span className="font-bold text-foreground">Automated Z-Reports</span>
                </div>
                <div className="p-3 rounded-lg border border-border bg-muted/30">
                  <span className="text-muted-foreground block text-[10px]">STOCK CONTROL</span>
                  <span className="font-bold text-foreground">Live Auto-Deduction</span>
                </div>
                <div className="p-3 rounded-lg border border-border bg-muted/30">
                  <span className="text-muted-foreground block text-[10px]">EXPORTS</span>
                  <span className="font-bold text-foreground">CSV, PDF & API Sync</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
