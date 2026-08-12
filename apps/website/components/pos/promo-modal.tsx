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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-md border border-border bg-card p-5 shadow-xl animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="size-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-foreground">Apply Promo Voucher</h3>
          </div>
          <button
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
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
              className="flex-1 rounded-md border border-border bg-muted/30 px-3 py-2 text-xs font-mono uppercase text-foreground outline-none focus:border-blue-600"
            />
            <Button
              size="sm"
              onClick={() => handleApply(inputCode)}
              disabled={!inputCode.trim()}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Apply
            </Button>
          </div>

          {feedback && (
            <div
              className={`rounded-md p-2.5 text-xs font-semibold ${
                feedback.success
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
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
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
                      : "border-border bg-muted/20 hover:border-blue-400"
                  }`}
                >
                  <div>
                    <div className="font-mono font-bold">{p.code}</div>
                    <div className="text-[11px] text-muted-foreground">{p.description}</div>
                  </div>
                  {isCurrent && <Check className="size-4 text-emerald-600" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
