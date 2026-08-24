"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown, ChefHat, CheckCircle2, Clock, UtensilsCrossed } from "lucide-react"
import { Order } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TrackOrderBarProps {
  orders: Order[]
  onUpdateStatus: (orderId: string, status: Order["status"]) => void
}

const STATUS_CONFIG: Record<
  Order["status"],
  { label: string; variant: "default" | "secondary" | "outline" | "destructive"; icon: React.ReactNode }
> = {
  "On Kitchen Hand": {
    label: "On Kitchen Hand",
    variant: "outline",
    icon: <ChefHat className="size-3" />,
  },
  "To be Served": {
    label: "To be Served",
    variant: "secondary",
    icon: <UtensilsCrossed className="size-3" />,
  },
  "All Done": {
    label: "All Done",
    variant: "default",
    icon: <CheckCircle2 className="size-3" />,
  },
  Completed: {
    label: "Completed",
    variant: "outline",
    icon: <CheckCircle2 className="size-3" />,
  },
  Cancelled: {
    label: "Cancelled",
    variant: "destructive",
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
    <Card className="w-full border-border bg-card shadow-xs transition-all">
      <CardContent className="p-0">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <span>Track Order</span>
              {isExpanded ? (
                <ChevronDown className="size-3.5" />
              ) : (
                <ChevronUp className="size-3.5" />
              )}
            </Button>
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
                  <Card
                    key={ord.id}
                    onClick={() => handleCycleStatus(ord)}
                    className="flex min-w-[220px] sm:min-w-[240px] flex-col justify-between gap-1.5 border-border bg-muted/30 p-2.5 transition-all hover:border-primary/40 hover:bg-card cursor-pointer shadow-none"
                    title="Click to advance kitchen order status"
                  >
                    <CardContent className="p-0 flex flex-col justify-between h-full gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-foreground truncate">
                          {ord.customerName}
                        </span>
                        <Badge variant={statusInfo.variant} className="shrink-0 whitespace-nowrap gap-1 text-[10px] font-bold">
                          {statusInfo.icon}
                          {statusInfo.label}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>
                          {ord.tableNumber} · {ord.orderType}
                        </span>
                        <span className="font-mono">{ord.time}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
