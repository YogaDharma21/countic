"use client"

import { useState, useEffect } from "react"
import { Minus, Plus } from "lucide-react"
import { Product } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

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

  if (!product) return null

  const totalPrice = (product.price * quantity).toFixed(2)

  const handleAdd = () => {
    onAddToCart(product, quantity, notes)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-5 bg-card">
        <DialogHeader className="pb-2 border-b border-border">
          <DialogTitle className="text-base font-semibold">Detail Menu</DialogTitle>
        </DialogHeader>

        {/* Content */}
        <div className="flex flex-col gap-4 max-h-[75vh] overflow-y-auto pt-2">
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
            <Badge variant="secondary" className="self-start text-xs font-semibold">
              {product.categoryName}
            </Badge>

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
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="size-8 rounded-md"
            >
              <Minus className="size-3.5" />
            </Button>
            <span className="text-base font-bold text-foreground w-8 text-center">{quantity}</span>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setQuantity((q) => q + 1)}
              className="size-8 rounded-md"
            >
              <Plus className="size-3.5" />
            </Button>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAdd}
            className="w-full rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 shadow-md"
          >
            Add to Cart (${totalPrice})
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
