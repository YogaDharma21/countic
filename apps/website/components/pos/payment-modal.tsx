"use client"

import { QrCode, CreditCard, DollarSign, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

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
  const METHODS = [
    { id: "QRIS", label: "QRIS / E-Wallet", icon: <QrCode className="size-5" />, desc: "Scan QR with any banking app" },
    { id: "Cash", label: "Cash Payment", icon: <DollarSign className="size-5" />, desc: "Pay with physical cash" },
    { id: "Card", label: "Credit / Debit Card", icon: <CreditCard className="size-5" />, desc: "Swipe or dip EDC machine" },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-5 bg-card">
        <DialogHeader className="pb-2 border-b border-border">
          <DialogTitle className="text-sm font-bold">Select Payment Method</DialogTitle>
        </DialogHeader>

        <div className="mt-2 flex flex-col gap-3">
          <Card className="bg-muted p-3 text-center border border-border shadow-none">
            <CardContent className="p-0">
              <span className="text-xs font-semibold text-muted-foreground block">Total Amount Due</span>
              <span className="text-2xl font-extrabold text-foreground">
                ${totalAmount.toFixed(2)}
              </span>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2.5">
            {METHODS.map((m) => {
              const isSelected = selectedMethod === m.id
              return (
                <Card
                  key={m.id}
                  onClick={() => onSelectMethod(m.id)}
                  className={`flex items-center justify-between p-3 transition-colors cursor-pointer border shadow-none ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:bg-muted/40"
                  }`}
                >
                  <CardContent className="p-0 flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-9 items-center justify-center rounded-md ${
                          isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {m.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{m.label}</div>
                        <div className="text-[11px] text-muted-foreground">{m.desc}</div>
                      </div>
                    </div>

                    {isSelected && <CheckCircle2 className="size-4 text-primary" />}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {selectedMethod === "QRIS" && (
            <div className="flex flex-col items-center justify-center p-3 border border-dashed border-border rounded-md bg-muted/20">
              <QrCode className="size-20 text-foreground" />
              <span className="text-[11px] text-muted-foreground mt-1">Scan QR Code to finish payment</span>
            </div>
          )}

          <Button
            onClick={() => {
              onConfirmPayment()
              onClose()
            }}
            className="mt-2 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 shadow-md"
          >
            Confirm & Complete (${totalAmount.toFixed(2)})
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
