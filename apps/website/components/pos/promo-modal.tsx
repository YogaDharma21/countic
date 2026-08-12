"use client"

import { useState } from "react"
import { Ticket, X, Check } from "lucide-react"
import { PROMOS } from "@/lib/db"
import { Button } from "@/components/ui/button"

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

  if (!isOpen) return null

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
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-md border border-border bg-card p-5 shadow-xl animate-in zoom-in-95 duration-150"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="size-4 text-foreground" />
            <h3 className="text-sm font-bold text-foreground">Apply Promo Voucher</h3>
          </div>
          <button
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-full text-destructive hover:bg-destructive/10"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              placeholder="Enter Promo Code (e.g. SWEET10)"
              className="flex-1 rounded-md border border-border bg-muted/30 px-3 py-2 text-xs font-mono uppercase text-foreground outline-none focus:border-primary"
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
                  {isCurrent && <Check className="size-4 text-primary" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
