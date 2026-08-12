"use client"

import * as React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PricingSection() {
  const scrollToDemo = () => {
    const el = document.getElementById("demo")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="pricing" className="py-16 md:py-24 border-b border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="font-mono text-xs uppercase tracking-widest mb-3 border-foreground/20 text-foreground">
            Simple Transparent Pricing
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Straightforward Pricing for Any Business Scale
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            No hidden transaction commissions, no unexpected add-on fees. Pay flat monthly rates for complete terminal power.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          {/* Plan 1: Starter */}
          <Card className="border-border/80 bg-card flex flex-col justify-between shadow-xs">
            <CardHeader className="p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Starter Tier</span>
              <CardTitle className="text-2xl font-bold font-mono text-foreground mt-1">Single Store</CardTitle>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-black text-foreground">$29</span>
                <span className="font-mono text-xs text-muted-foreground">/ month per terminal</span>
              </div>
              <CardDescription className="text-muted-foreground text-xs mt-2">
                Ideal for independent cafes, food trucks, and popup stores needing fast POS checkout.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 pt-0 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>1 Active POS Terminal</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Basic Product & Inventory Catalog</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Cash, Card & QR Payment Processing</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Daily Sales Z-Reports</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground line-through">
                <Check className="size-4 shrink-0 opacity-30" />
                <span>Kitchen Display Sync (KDS)</span>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              <Button onClick={scrollToDemo} variant="outline" className="w-full font-mono text-xs uppercase font-bold cursor-pointer">
                Start 14-Day Free Trial
              </Button>
            </CardFooter>
          </Card>

          {/* Plan 2: Pro (Featured) */}
          <Card className="border-2 border-foreground bg-card flex flex-col justify-between shadow-xl relative overflow-visible">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
              <Badge className="bg-foreground text-background font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-0.5 shadow-sm">
                Most Popular
              </Badge>
            </div>

            <CardHeader className="p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Pro Tier</span>
              <CardTitle className="text-2xl font-bold font-mono text-foreground mt-1">Multi-Terminal & Kitchen</CardTitle>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-black text-foreground">$79</span>
                <span className="font-mono text-xs text-muted-foreground">/ month per venue</span>
              </div>
              <CardDescription className="text-muted-foreground text-xs mt-2">
                For busy restaurants, cafes, and bars needing live kitchen order routing & table management.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 pt-0 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Unlimited Active POS Terminals</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Real-Time Kitchen Display System (KDS)</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Interactive Table Status Management</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Automated Stock Deduction & Low-Stock Alerts</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Advanced Category & Velocity Analytics</span>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              <Button onClick={scrollToDemo} className="w-full font-mono text-xs uppercase font-bold cursor-pointer">
                Launch Pro Plan
              </Button>
            </CardFooter>
          </Card>

          {/* Plan 3: Enterprise */}
          <Card className="border-border/80 bg-card flex flex-col justify-between shadow-xs">
            <CardHeader className="p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Enterprise</span>
              <CardTitle className="text-2xl font-bold font-mono text-foreground mt-1">Franchise & Custom</CardTitle>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-black text-foreground">Custom</span>
              </div>
              <CardDescription className="text-muted-foreground text-xs mt-2">
                Tailored multi-location sync, custom ERP/accounting integrations, and 99.99% guaranteed SLA.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 pt-0 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Multi-Location Franchise Management</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Custom ERP & Accounting API Connectors</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>Dedicated Technical Account Manager</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Check className="size-4 shrink-0 text-foreground" />
                <span>99.99% Uptime SLA Guarantee</span>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              <Button onClick={scrollToDemo} variant="outline" className="w-full font-mono text-xs uppercase font-bold cursor-pointer">
                Contact Enterprise Sales
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
