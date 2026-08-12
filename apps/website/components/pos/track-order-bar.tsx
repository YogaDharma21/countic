"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown, ChefHat, CheckCircle2, Clock, UtensilsCrossed } from "lucide-react"
import { Order } from "@/lib/db"

interface TrackOrderBarProps {
  orders: Order[]
  onUpdateStatus: (orderId: string, status: Order["status"]) => void
}

const STATUS_CONFIG: Record<
  Order["status"],
  { label: string; badgeClass: string; icon: React.ReactNode }
> = {
  "On Kitchen Hand": {
    label: "On Kitchen Hand",
    badgeClass: "bg-muted text-muted-foreground border border-border",
    icon: <ChefHat className="size-3" />,
  },
  "To be Served": {
    label: "To be Served",
    badgeClass: "bg-secondary text-secondary-foreground border border-border",
    icon: <UtensilsCrossed className="size-3" />,
  },
  "All Done": {
    label: "All Done",
    badgeClass: "bg-primary text-primary-foreground border border-transparent",
    icon: <CheckCircle2 className="size-3" />,
  },
  Completed: {
    label: "Completed",
    badgeClass: "bg-muted text-muted-foreground border border-border",
    icon: <CheckCircle2 className="size-3" />,
  },
  Cancelled: {
    label: "Cancelled",
    badgeClass: "bg-destructive/10 text-destructive border border-destructive/20",
    icon: <Clock className="size-3" />,
  },
}

export function TrackOrderBar({ orders, onUpdateStatus }: TrackOrderBarProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(true)

  if (orders.length === 0) return null

  const handleCycleStatus = (order: Order) => {
    const statusFlow: Order["status"][] = [
      "On Kitchen Hand",
      "To be Served",
      "All Done",
      "Completed",
    ]
    const currentIdx = statusFlow.indexOf(order.status)
    const nextStatus = statusFlow[(currentIdx + 1) % statusFlow.length]
    onUpdateStatus(order.id, nextStatus)
  }

  return (
    <div className="w-full rounded-md border border-border bg-card shadow-xs transition-all">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <span>Track Order</span>
            {isExpanded ? (
              <ChevronDown className="size-3.5" />
            ) : (
              <ChevronUp className="size-3.5" />
            )}
          </button>
          <span className="text-xs text-muted-foreground font-medium">
            {orders.length} active kitchen order{orders.length > 1 ? "s" : ""}
          </span>
        </div>

        <span className="text-[11px] text-muted-foreground hidden sm:inline">
          Click order card to change status
        </span>
      </div>

      {/* Orders List */}
      {isExpanded && (
        <div className="border-t border-border p-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-3 min-w-max">
            {orders.map((ord) => {
              const statusInfo = STATUS_CONFIG[ord.status] || STATUS_CONFIG["On Kitchen Hand"]
              return (
                <div
                  key={ord.id}
                  onClick={() => handleCycleStatus(ord)}
                  className="flex min-w-[200px] flex-col justify-between gap-1.5 rounded-md border border-border bg-muted/30 p-2.5 transition-all hover:border-primary/40 hover:bg-card cursor-pointer shadow-2xs"
                  title="Click to advance kitchen order status"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground truncate max-w-[120px]">
                      {ord.customerName}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${statusInfo.badgeClass}`}>
                      {statusInfo.icon}
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>
                      {ord.tableNumber} · {ord.orderType}
                    </span>
                    <span className="font-mono">{ord.time}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
