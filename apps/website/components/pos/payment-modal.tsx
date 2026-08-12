"use client"

import { QrCode, CreditCard, DollarSign, X, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaymentModalProps {
  isOpen: boolean
  selectedMethod: string
  totalAmount: number
  onClose: () => void
  onSelectMethod: (method: string) => void
  onConfirmPayment: () => void
}

export function PaymentModal({
  isOpen,
  selectedMethod,
  totalAmount,
  onClose,
  onSelectMethod,
  onConfirmPayment,
}: PaymentModalProps) {
  if (!isOpen) return null

  const METHODS = [
    { id: "QRIS", label: "QRIS / E-Wallet", icon: <QrCode className="size-5" />, desc: "Scan QR with any banking app" },
    { id: "Cash", label: "Cash Payment", icon: <DollarSign className="size-5" />, desc: "Pay with physical cash" },
    { id: "Card", label: "Credit / Debit Card", icon: <CreditCard className="size-5" />, desc: "Swipe or dip EDC machine" },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-md border border-border bg-card p-5 shadow-xl animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-sm font-bold text-foreground">Select Payment Method</h3>
          <button
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <div className="rounded-md bg-blue-50/80 p-3 text-center dark:bg-blue-950/40">
            <span className="text-xs font-semibold text-muted-foreground block">Total Amount Due</span>
            <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
              ${totalAmount.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {METHODS.map((m) => {
              const isSelected = selectedMethod === m.id
              return (
                <div
                  key={m.id}
                  onClick={() => onSelectMethod(m.id)}
                  className={`flex items-center justify-between rounded-md border p-3 transition-colors cursor-pointer ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-950/40"
                      : "border-border bg-card hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-9 items-center justify-center rounded-md ${
                        isSelected ? "bg-blue-600 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {m.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">{m.label}</div>
                      <div className="text-[11px] text-muted-foreground">{m.desc}</div>
                    </div>
                  </div>

                  {isSelected && <CheckCircle2 className="size-4 text-blue-600 dark:text-blue-400" />}
                </div>
              )
            })}
          </div>

          {selectedMethod === "QRIS" && (
            <div className="flex flex-col items-center justify-center p-3 border border-dashed border-border rounded-md bg-slate-50 dark:bg-slate-900">
              <QrCode className="size-20 text-slate-800 dark:text-slate-200" />
              <span className="text-[11px] text-muted-foreground mt-1">Scan QR Code to finish payment</span>
            </div>
          )}

          <Button
            onClick={() => {
              onConfirmPayment()
              onClose()
            }}
            className="mt-2 w-full rounded-md bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 shadow-md"
          >
            Confirm & Complete (${totalAmount.toFixed(2)})
          </Button>
        </div>
      </div>
    </div>
  )
}
