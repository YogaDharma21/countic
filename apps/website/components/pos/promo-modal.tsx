"use client"

import { useState } from "react"
import { Ticket, Check } from "lucide-react"
import { PROMOS } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface PromoModalProps {
  isOpen: boolean
  onClose: () => void
  onApplyPromo: (code: string) => { success: boolean; message: string }
  currentPromoCode?: string
}

export function PromoModal({
  isOpen,
  onClose,
  onApplyPromo,
  currentPromoCode,
}: PromoModalProps) {
  const [inputCode, setInputCode] = useState("")
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null)

  const handleApply = (codeToApply: string) => {
    const res = onApplyPromo(codeToApply)
    setFeedback(res)
    if (res.success) {
      setTimeout(() => {
        onClose()
        setFeedback(null)
      }, 600)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-sm p-5 bg-card">
        <DialogHeader className="pb-2 border-b border-border">
          <DialogTitle className="flex items-center gap-2 text-sm font-bold">
            <Ticket className="size-4 text-foreground" />
            <span>Apply Promo Voucher</span>
          </DialogTitle>
        </DialogHeader>

        <div className="mt-2 flex flex-col gap-4">
          <div className="flex gap-2">
            <Input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              placeholder="Promo Code (SWEET10)"
              className="flex-1 text-xs font-mono uppercase bg-muted/30"
            />
            <Button
              size="sm"
              onClick={() => handleApply(inputCode)}
              disabled={!inputCode.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Apply
            </Button>
          </div>

          {feedback && (
            <div
              className={`rounded-md p-2.5 text-xs font-semibold ${
                feedback.success
                  ? "bg-secondary text-secondary-foreground border border-border"
                  : "bg-destructive/10 text-destructive border border-destructive/20"
              }`}
            >
              {feedback.message}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-muted-foreground">Available Vouchers:</span>
            {PROMOS.map((p) => {
              const isCurrent = currentPromoCode === p.code
              return (
                <div
                  key={p.code}
                  onClick={() => handleApply(p.code)}
                  className={`flex items-center justify-between rounded-md border p-2.5 text-xs transition-colors cursor-pointer ${
                    isCurrent
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-muted/20 hover:border-primary/50"
                  }`}
                >
                  <div>
                    <div className="font-mono font-bold">{p.code}</div>
                    <div className="text-[11px] text-muted-foreground">{p.description}</div>
                  </div>
                  {isCurrent && <Badge variant="default" className="text-[10px]">Applied</Badge>}
                </div>
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
