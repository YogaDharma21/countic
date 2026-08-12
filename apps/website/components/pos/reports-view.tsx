"use client"

import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Users } from "lucide-react"
import { Order } from "@/lib/db"

interface ReportsViewProps {
  orders: Order[]
}

export function ReportsView({ orders }: ReportsViewProps) {
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
  const totalOrdersCount = orders.length
  const avgOrderValue = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Sales Analytics & Reports</h1>
        <p className="text-xs text-muted-foreground">
          Real-time summary of revenue, sales count, and transaction performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-md border border-border bg-card p-4 shadow-xs">
          <div className="flex size-12 items-center justify-center rounded-md bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
            <DollarSign className="size-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-muted-foreground">Total Revenue</span>
            <div className="text-xl font-bold text-foreground">${totalRevenue.toFixed(2)}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-md border border-border bg-card p-4 shadow-xs">
          <div className="flex size-12 items-center justify-center rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <ShoppingBag className="size-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-muted-foreground">Total Orders</span>
            <div className="text-xl font-bold text-foreground">{totalOrdersCount}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-md border border-border bg-card p-4 shadow-xs">
          <div className="flex size-12 items-center justify-center rounded-md bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
            <TrendingUp className="size-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-muted-foreground">Avg. Order Value</span>
            <div className="text-xl font-bold text-foreground">${avgOrderValue.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
