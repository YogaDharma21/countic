"use client"

import { useState, useEffect } from "react"
import { Menu, Calendar, Clock, Power, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface POSHeaderProps {
  isOpen: boolean
  onToggleSideNav: () => void
  onToggleStoreStatus: () => void
  onOpenMobileCart: () => void
  cartItemCount: number
  showCartButton?: boolean
}

export function POSHeader({
  isOpen,
  onToggleSideNav,
  onToggleStoreStatus,
  onOpenMobileCart,
  cartItemCount,
  showCartButton = true,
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
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <Calendar className="size-3.5 text-foreground" />
          <span>{dateStr}</span>
        </div>

        {/* Time Display */}
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <Clock className="size-3.5 text-foreground" />
          <span>{timeStr}</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Open / Close Order Status Toggle */}
        <button
          onClick={onToggleStoreStatus}
          className="flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-accent transition-colors"
        >
          <span
            className={`size-2 rounded-full ${
              isOpen ? "bg-emerald-500 animate-pulse" : "bg-destructive"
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
          className="rounded-full border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <Power className="size-3.5" />
        </Button>

        {/* Mobile Cart Button */}
        {showCartButton && (
          <Button
            variant="default"
            size="sm"
            onClick={onOpenMobileCart}
            className="flex lg:hidden items-center gap-1.5 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 shadow-xs"
          >
            <ShoppingCart className="size-4" />
            <span>Cart</span>
            {cartItemCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-primary-foreground text-[11px] font-bold text-primary">
                {cartItemCount}
              </span>
            )}
          </Button>
        )}
      </div>
    </header>
  )
}
