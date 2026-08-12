"use client"

import { useState, useEffect } from "react"
import { Menu, Calendar, Clock, Power, ShoppingCart, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface POSHeaderProps {
  isOpen: boolean
  onToggleSideNav: () => void
  onToggleStoreStatus: () => void
  onOpenMobileCart: () => void
  cartItemCount: number
}

export function POSHeader({
  isOpen,
  onToggleSideNav,
  onToggleStoreStatus,
  onOpenMobileCart,
  cartItemCount,
}: POSHeaderProps) {
  const [timeStr, setTimeStr] = useState<string>("07:59 AM")
  const [dateStr, setDateStr] = useState<string>("Wed, 29 May 2024")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      )
      setDateStr(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      )
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onToggleSideNav}
          aria-label="Open Navigation Drawer"
          className="rounded-md border-border bg-background shadow-xs hover:bg-muted text-foreground"
        >
          <Menu className="size-4" />
        </Button>

        {/* Date Display */}
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground">
          <Calendar className="size-3.5 text-blue-600 dark:text-blue-400" />
          <span>{dateStr}</span>
        </div>

        {/* Time Display */}
        <div className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground">
          <Clock className="size-3.5 text-blue-600 dark:text-blue-400" />
          <span>{timeStr}</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Open / Close Order Status Toggle */}
        <button
          onClick={onToggleStoreStatus}
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
            isOpen
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
          }`}
        >
          <span
            className={`size-2 rounded-full ${
              isOpen ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
            }`}
          />
          <span>{isOpen ? "Open Order" : "Close Order"}</span>
        </button>

        {/* Power Button */}
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onToggleStoreStatus}
          title={isOpen ? "Close Store / Turn Off" : "Open Store"}
          className="rounded-full border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900/50 dark:text-rose-400 dark:hover:bg-rose-950"
        >
          <Power className="size-3.5" />
        </Button>

        {/* Mobile Cart Button */}
        <Button
          variant="default"
          size="sm"
          onClick={onOpenMobileCart}
          className="flex lg:hidden items-center gap-1.5 rounded-md bg-blue-600 font-medium text-white hover:bg-blue-700 shadow-xs"
        >
          <ShoppingCart className="size-4" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-blue-600">
              {cartItemCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  )
}
