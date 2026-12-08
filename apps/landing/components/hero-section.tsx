"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ShieldCheck, Zap, Terminal, Activity } from "lucide-react"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative pt-16 pb-14 md:pt-24 md:pb-20 border-b border-border/80 overflow-hidden bg-background">
      {/* Background Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Release Badge */}
        <Badge variant="outline" className="mb-6 px-3 py-1 font-mono text-xs uppercase tracking-widest gap-2 bg-card border-foreground/20 text-foreground">
          <span className="size-1.5 rounded-full bg-foreground animate-pulse" />
          <span>MiniPOS 2.0 • Monochrome POS Engine</span>
        </Badge>

        {/* Main Headline */}
        <h1 className="max-w-4xl font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
          The Point of Sale Built for <br className="hidden sm:inline" />
          <span className="font-mono underline decoration-foreground/30 underline-offset-8">High-Velocity</span> Operations.
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          Engineered for cafes, restaurants, and retail spaces. Process transactions in sub-seconds, manage kitchen orders live, track inventory automatically, and monitor revenue stats—with zero color distraction.
        </p>

        {/* CTA Button Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Button
            onClick={() => scrollToSection("demo")}
            size="lg"
            className="w-full sm:w-auto h-12 px-8 font-mono text-sm uppercase tracking-wider font-bold shadow-md cursor-pointer gap-2"
          >
            <span>Try Interactive Demo</span>
            <ArrowRight className="size-4" />
          </Button>

          <Button
            onClick={() => scrollToSection("features")}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto h-12 px-8 font-mono text-sm uppercase tracking-wider font-semibold border-border/80 hover:bg-muted cursor-pointer"
          >
            <span>Explore Capabilities</span>
          </Button>
        </div>

        {/* Statistics Bar */}
        <div className="mt-14 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl border border-border bg-card/60 backdrop-blur-xs shadow-xs">
          <div className="flex flex-col items-center justify-center p-3 border-r border-border/50 last:border-r-0">
            <span className="font-mono text-2xl font-black text-foreground">&lt; 40ms</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">Order Latency</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 border-r border-border/50 md:border-r border-border/50 last:border-r-0">
            <span className="font-mono text-2xl font-black text-foreground">99.99%</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">System Uptime</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 border-r border-border/50 last:border-r-0">
            <span className="font-mono text-2xl font-black text-foreground">10M+</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">Transactions</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3">
            <span className="font-mono text-2xl font-black text-foreground">100%</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">Offline Ready</span>
          </div>
        </div>
      </div>
    </section>
  )
}
