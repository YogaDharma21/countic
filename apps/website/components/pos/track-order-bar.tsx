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
    badgeClass: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200",
    icon: <ChefHat className="size-3" />,
  },
  "To be Served": {
    label: "To be Served",
    badgeClass: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200",
    icon: <UtensilsCrossed className="size-3" />,
  },
  "All Done": {
    label: "All Done",
    badgeClass: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200",
    icon: <CheckCircle2 className="size-3" />,
  },
  Completed: {
    label: "Completed",
    badgeClass: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200",
    icon: <CheckCircle2 className="size-3" />,
  },
  Cancelled: {
    label: "Cancelled",
    badgeClass: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200",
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
            className="flex items-center gap-2 rounded-md bg-blue-600 px-3 py-1 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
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
                  className="flex min-w-[200px] flex-col justify-between gap-1.5 rounded-md border border-border bg-muted/30 p-2.5 transition-all hover:border-blue-400 hover:bg-card cursor-pointer shadow-2xs"
                  title="Click to advance kitchen order status"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground truncate max-w-[120px]">
                      {ord.customerName}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusInfo.badgeClass}`}>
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
