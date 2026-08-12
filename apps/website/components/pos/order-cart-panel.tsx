"use client"

import { useState } from "react"
import {
  Receipt,
  Pencil,
  Minus,
  Plus,
  Trash2,
  Ticket,
  CreditCard,
  QrCode,
  DollarSign,
  X,
  FileText,
} from "lucide-react"
import { OrderItem } from "@/lib/db"
import { Button } from "@/components/ui/button"

interface OrderCartPanelProps {
  items: OrderItem[]
  customerName: string
  orderNumber: string
  tableNumber: string
  orderType: "Dine In" | "Take Away" | "Delivery"
  subtotal: number
  tax: number
  discount: number
  total: number
  promoCode?: string
  selectedPaymentMethod: string
  onUpdateQuantity: (itemId: string, delta: number) => void
  onUpdateNotes: (itemId: string, notes: string) => void
  onRemoveItem: (itemId: string) => void
  onUpdateCartDetails: (details: {
    customerName?: string
    orderNumber?: string
    tableNumber?: string
    orderType?: "Dine In" | "Take Away" | "Delivery"
  }) => void
  onOpenPromoModal: () => void
  onRemovePromo: () => void
  onOpenPaymentModal: () => void
  onPlaceOrder: () => void
  onCloseMobileCart?: () => void
}

export function OrderCartPanel({
  items,
  customerName,
  orderNumber,
  tableNumber,
  orderType,
  subtotal,
  tax,
  discount,
  total,
  promoCode,
  selectedPaymentMethod,
  onUpdateQuantity,
  onUpdateNotes,
  onRemoveItem,
  onUpdateCartDetails,
  onOpenPromoModal,
  onRemovePromo,
  onOpenPaymentModal,
  onPlaceOrder,
  onCloseMobileCart,
}: OrderCartPanelProps) {
  const [isEditingCustomer, setIsEditingCustomer] = useState(false)
  const [tempCustomerName, setTempCustomerName] = useState(customerName)
  const [tempOrderNumber, setTempOrderNumber] = useState(orderNumber)
  const [editingNoteItemId, setEditingNoteItemId] = useState<string | null>(null)
  const [noteText, setNoteText] = useState("")

  const handleSaveCustomerInfo = () => {
    onUpdateCartDetails({
      customerName: tempCustomerName || "Customer",
      orderNumber: tempOrderNumber || "#001",
    })
    setIsEditingCustomer(false)
  }

  const handleSaveNote = () => {
    if (editingNoteItemId) {
      onUpdateNotes(editingNoteItemId, noteText)
      setEditingNoteItemId(null)
    }
  }

  return (
    <div className="flex h-full flex-col justify-between bg-card p-4 sm:p-5 border-l border-border">
      {/* Top Header & Customer Info */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Receipt className="size-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground leading-tight">
                {customerName || "Customer's Name"}
              </h2>
              <div className="text-xs text-muted-foreground">
                Order Number: {orderNumber || "#000"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setTempCustomerName(customerName)
                setTempOrderNumber(orderNumber)
                setIsEditingCustomer(true)
              }}
              className="flex size-8 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
              title="Edit customer name / order #"
            >
              <Pencil className="size-3.5" />
            </button>
            {onCloseMobileCart && (
              <button
                onClick={onCloseMobileCart}
                className="flex lg:hidden size-8 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Table & Order Type Selectors */}
        <div className="grid grid-cols-2 gap-2.5">
          <select
            value={tableNumber}
            onChange={(e) => onUpdateCartDetails({ tableNumber: e.target.value })}
            className="w-full rounded-md border border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-foreground outline-none transition-colors focus:border-primary"
          >
            <option value="Select Table">Select Table</option>
            <option value="Table 01">Table 01</option>
            <option value="Table 02">Table 02</option>
            <option value="Table 03">Table 03</option>
            <option value="Table 04">Table 04</option>
            <option value="Table 05">Table 05</option>
            <option value="Table 06">Table 06</option>
            <option value="Takeaway Bar">Takeaway Bar</option>
          </select>

          <select
            value={orderType}
            onChange={(e) =>
              onUpdateCartDetails({
                orderType: e.target.value as "Dine In" | "Take Away" | "Delivery",
              })
            }
            className="w-full rounded-md border border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-foreground outline-none transition-colors focus:border-primary"
          >
            <option value="Dine In">Dine In</option>
            <option value="Take Away">Take Away</option>
            <option value="Delivery">Delivery</option>
          </select>
        </div>
      </div>

      {/* Cart Items List */}
      <div className="my-4 flex-1 overflow-y-auto pr-1">
        {items.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center text-muted-foreground">
            <Receipt className="size-10 stroke-1 opacity-40" />
            <p className="mt-2 text-xs font-medium">No Item Selected</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/20 p-2.5 transition-colors"
              >
                {/* Thumbnail */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-12 rounded-md object-cover bg-muted shrink-0"
                />

                {/* Name & Price */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-xs font-bold text-foreground truncate">{item.name}</span>
                  <span className="text-xs text-muted-foreground font-semibold">
                    ${item.price.toFixed(2)}
                  </span>
                  {item.notes && (
                    <span className="text-[11px] text-muted-foreground italic line-clamp-1">
                      &quot;{item.notes}&quot;
                    </span>
                  )}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      setEditingNoteItemId(item.id)
                      setNoteText(item.notes || "")
                    }}
                    className="flex size-6 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                    title="Edit Item Notes"
                  >
                    <FileText className="size-3" />
                  </button>

                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="flex size-6 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                  >
                    <Minus className="size-3" />
                  </button>

                  <span className="w-5 text-center text-xs font-bold text-foreground">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="flex size-6 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                  >
                    <Plus className="size-3" />
                  </button>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="flex size-6 items-center justify-center rounded-md text-destructive hover:bg-destructive/10 ml-0.5"
                    title="Remove item"
                  >
                    <Trash2 className="size-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Summary & Payment Actions */}
      <div className="flex flex-col gap-3 border-t border-dashed border-border pt-4">
        {/* Pricing Calculation */}
        <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (10%)</span>
            <span className="font-semibold text-foreground">${tax.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-muted-foreground font-medium">
              <span className="flex items-center gap-1">
                Discount ({promoCode || "Promo"})
                <button
                  onClick={onRemovePromo}
                  className="text-destructive underline text-[10px] ml-1"
                >
                  Remove
                </button>
              </span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        {/* TOTAL */}
        <div className="flex items-center justify-between border-t border-border pt-2">
          <span className="text-sm font-bold text-foreground">TOTAL</span>
          <span className="text-lg font-extrabold text-foreground">${total.toFixed(2)}</span>
        </div>

        {/* Promo Code & Payment Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onOpenPromoModal}
            className={`flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
              promoCode
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-muted/30 text-foreground hover:bg-muted"
            }`}
          >
            <Ticket className="size-3.5" />
            <span className="truncate">{promoCode ? "Promo Applied" : "Add Promo"}</span>
          </button>

          <button
            onClick={onOpenPaymentModal}
            className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-2 text-xs font-bold text-secondary-foreground hover:bg-muted"
          >
            {selectedPaymentMethod === "QRIS" && <QrCode className="size-3.5" />}
            {selectedPaymentMethod === "Card" && <CreditCard className="size-3.5" />}
            {selectedPaymentMethod === "Cash" && <DollarSign className="size-3.5" />}
            <span>{selectedPaymentMethod}</span>
          </button>
        </div>

        {/* Place Order Button */}
        <Button
          onClick={onPlaceOrder}
          disabled={items.length === 0}
          className="w-full rounded-md bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 disabled:opacity-50"
        >
          Place Order
        </Button>
      </div>

      {/* Edit Customer Modal */}
      {isEditingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-md border border-border bg-card p-5 shadow-xl">
            <h3 className="text-sm font-bold text-foreground mb-3">Edit Customer & Order</h3>
            <div className="flex flex-col gap-3 text-xs">
              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Customer Name</label>
                <input
                  type="text"
                  value={tempCustomerName}
                  onChange={(e) => setTempCustomerName(e.target.value)}
                  className="w-full rounded-md border border-border bg-muted/40 p-2 text-foreground outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Order Number</label>
                <input
                  type="text"
                  value={tempOrderNumber}
                  onChange={(e) => setTempOrderNumber(e.target.value)}
                  className="w-full rounded-md border border-border bg-muted/40 p-2 text-foreground outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsEditingCustomer(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSaveCustomerInfo} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Note Modal */}
      {editingNoteItemId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-md border border-border bg-card p-5 shadow-xl">
            <h3 className="text-sm font-bold text-foreground mb-3">Edit Item Note</h3>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="e.g. Extra sauce, no sugar..."
              className="w-full rounded-md border border-border bg-muted/40 p-2.5 text-xs text-foreground outline-none focus:border-primary"
              rows={3}
            />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditingNoteItemId(null)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSaveNote} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Save Note
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
