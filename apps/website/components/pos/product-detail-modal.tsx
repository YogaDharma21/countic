"use client"

import { useState, useEffect } from "react"
import { X, Minus, Plus } from "lucide-react"
import { Product } from "@/lib/db"
import { Button } from "@/components/ui/button"

interface ProductDetailModalProps {
  isOpen: boolean
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, quantity: number, notes: string) => void
}

export function ProductDetailModal({
  isOpen,
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState<number>(1)
  const [notes, setNotes] = useState<string>("")

  useEffect(() => {
    if (isOpen) {
      setQuantity(1)
      setNotes("")
    }
  }, [isOpen, product])

  if (!isOpen || !product) return null

  const totalPrice = (product.price * quantity).toFixed(2)

  const handleAdd = () => {
    onAddToCart(product, quantity, notes)
    onClose()
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-md border border-border bg-card shadow-xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="text-base font-semibold text-foreground">Detail Menu</h3>
          <button
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-full text-destructive hover:bg-destructive/10"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          {/* Image */}
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-md bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-2">
            <span
              className={`self-start inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${product.badgeColor}`}
            >
              {product.categoryName}
            </span>

            <h2 className="text-lg font-bold text-foreground">{product.name}</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">{product.description}</p>
            <div className="text-xl font-extrabold text-foreground">
              ${product.price.toFixed(2)}
            </div>
          </div>

          {/* Notes Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground">Order Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes to your order..."
              rows={2}
              className="w-full rounded-md border border-border bg-muted/30 p-2.5 text-xs text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-center gap-4 rounded-md border border-border bg-muted/40 py-2">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted disabled:opacity-40"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="text-base font-bold text-foreground w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted"
            >
              <Plus className="size-3.5" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAdd}
            className="w-full rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 shadow-md"
          >
            Add to Cart (${totalPrice})
          </Button>
        </div>
      </div>
    </div>
  )
}
