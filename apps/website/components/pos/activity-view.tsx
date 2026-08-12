"use client"

import { Clock, CheckCircle2, ChefHat, UtensilsCrossed, Receipt } from "lucide-react"
import { Order } from "@/lib/db"

interface ActivityViewProps {
  orders: Order[]
  onUpdateStatus: (orderId: string, status: Order["status"]) => void
}

export function ActivityView({ orders, onUpdateStatus }: ActivityViewProps) {
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Order Activity & History</h1>
        <p className="text-xs text-muted-foreground">
          View all recent cashier orders, track kitchen progress, and manage order statuses.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {orders.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-center text-muted-foreground border border-dashed border-border rounded-md">
            <Receipt className="size-10 stroke-1" />
            <p className="mt-2 text-sm font-semibold">No orders recorded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-col justify-between rounded-md border border-border bg-card p-4 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      {ord.orderNumber}
                    </span>
                    <h3 className="text-sm font-bold text-foreground">{ord.customerName}</h3>
                  </div>
                  <span className="text-xs font-bold text-foreground">${ord.total.toFixed(2)}</span>
                </div>

                <div className="my-3 flex flex-col gap-1 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Location:</span>
                    <span className="font-semibold text-foreground">{ord.tableNumber} ({ord.orderType})</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Payment:</span>
                    <span className="font-semibold text-foreground">{ord.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Time:</span>
                    <span className="font-mono text-foreground">{ord.time}</span>
                  </div>

                  <div className="mt-2 border-t border-border pt-2 flex flex-col gap-1">
                    <span className="text-[11px] font-bold text-muted-foreground">Items ({ord.items.length}):</span>
                    {ord.items.map((it) => (
                      <div key={it.id} className="flex justify-between text-[11px] text-foreground">
                        <span>{it.quantity}x {it.name}</span>
                        <span>${(it.price * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground font-medium">Status:</span>
                  <select
                    value={ord.status}
                    onChange={(e) => onUpdateStatus(ord.id, e.target.value as Order["status"])}
                    className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-semibold text-foreground outline-none focus:border-blue-600"
                  >
                    <option value="On Kitchen Hand">On Kitchen Hand</option>
                    <option value="To be Served">To be Served</option>
                    <option value="All Done">All Done</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
