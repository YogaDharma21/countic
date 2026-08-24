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
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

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
    <Card className="flex h-full flex-col justify-between bg-card p-4 sm:p-5 border-0 lg:border-l border-border rounded-none shadow-none">
      {/* Top Header & Customer Info */}
      <div className="flex flex-col gap-4">
        <CardHeader className="p-0 flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Receipt className="size-5" />
            </div>
            <div>
              <CardTitle className="text-base font-bold leading-tight">
                {customerName || "Customer's Name"}
              </CardTitle>
              <div className="text-xs text-muted-foreground">
                Order Number: {orderNumber || "#000"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => {
                setTempCustomerName(customerName)
                setTempOrderNumber(orderNumber)
                setIsEditingCustomer(true)
              }}
              title="Edit customer name / order #"
              className="rounded-md"
            >
              <Pencil className="size-3.5" />
            </Button>
            {onCloseMobileCart && (
              <Button
                variant="outline"
                size="icon-sm"
                onClick={onCloseMobileCart}
                className="lg:hidden rounded-md"
              >
                <X className="size-4" />
              </Button>
            )}
          </div>
        </CardHeader>

        {/* Table & Order Type Selectors using shadcn Select */}
        <div className="grid grid-cols-2 gap-2.5">
          <Select
            value={tableNumber}
            onValueChange={(val) => val && onUpdateCartDetails({ tableNumber: val })}
          >
            <SelectTrigger className="text-xs font-semibold bg-muted/40 h-9">
              <SelectValue placeholder="Select Table" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="Select Table">Select Table</SelectItem>
                <SelectItem value="Table 01">Table 01</SelectItem>
                <SelectItem value="Table 02">Table 02</SelectItem>
                <SelectItem value="Table 03">Table 03</SelectItem>
                <SelectItem value="Table 04">Table 04</SelectItem>
                <SelectItem value="Table 05">Table 05</SelectItem>
                <SelectItem value="Table 06">Table 06</SelectItem>
                <SelectItem value="Takeaway Bar">Takeaway Bar</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={orderType}
            onValueChange={(val) =>
              val &&
              onUpdateCartDetails({
                orderType: val as "Dine In" | "Take Away" | "Delivery",
              })
            }
          >
            <SelectTrigger className="text-xs font-semibold bg-muted/40 h-9">
              <SelectValue placeholder="Order Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="Dine In">Dine In</SelectItem>
                <SelectItem value="Take Away">Take Away</SelectItem>
                <SelectItem value="Delivery">Delivery</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cart Items List */}
      <CardContent className="p-0 my-4 flex-1 overflow-y-auto pr-1">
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
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => {
                      setEditingNoteItemId(item.id)
                      setNoteText(item.notes || "")
                    }}
                    title="Edit Item Notes"
                    className="size-6 p-0"
                  >
                    <FileText className="size-3" />
                  </Button>

                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="size-6 p-0"
                  >
                    <Minus className="size-3" />
                  </Button>

                  <span className="w-5 text-center text-xs font-bold text-foreground">
                    {item.quantity}
                  </span>

                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="size-6 p-0"
                  >
                    <Plus className="size-3" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => onRemoveItem(item.id)}
                    className="size-6 p-0 text-destructive hover:bg-destructive/10"
                    title="Remove item"
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      {/* Cart Summary & Payment Actions */}
      <CardFooter className="p-0 flex flex-col gap-3 border-t border-dashed border-border pt-4">
        {/* Pricing Calculation */}
        <div className="w-full flex flex-col gap-1.5 text-xs text-muted-foreground">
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
        <div className="w-full flex items-center justify-between border-t border-border pt-2">
          <span className="text-sm font-bold text-foreground">TOTAL</span>
          <span className="text-lg font-extrabold text-foreground">${total.toFixed(2)}</span>
        </div>

        {/* Promo Code & Payment Buttons */}
        <div className="w-full grid grid-cols-2 gap-2">
          <Button
            variant={promoCode ? "secondary" : "outline"}
            onClick={onOpenPromoModal}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <Ticket className="size-3.5" />
            <span className="truncate">{promoCode ? "Promo Applied" : "Add Promo"}</span>
          </Button>

          <Button
            variant="secondary"
            onClick={onOpenPaymentModal}
            className="flex items-center justify-center gap-1.5 text-xs font-bold"
          >
            {selectedPaymentMethod === "QRIS" && <QrCode className="size-3.5" />}
            {selectedPaymentMethod === "Card" && <CreditCard className="size-3.5" />}
            {selectedPaymentMethod === "Cash" && <DollarSign className="size-3.5" />}
            <span>{selectedPaymentMethod}</span>
          </Button>
        </div>

        {/* Place Order Button */}
        <Button
          onClick={onPlaceOrder}
          disabled={items.length === 0}
          className="w-full rounded-md bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 disabled:opacity-50"
        >
          Place Order
        </Button>
      </CardFooter>

      {/* Edit Customer Modal */}
      <Dialog open={isEditingCustomer} onOpenChange={setIsEditingCustomer}>
        <DialogContent className="max-w-sm p-5 bg-card">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold">Edit Customer & Order</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 text-xs">
            <div>
              <label className="text-muted-foreground font-medium mb-1 block">Customer Name</label>
              <Input
                type="text"
                value={tempCustomerName}
                onChange={(e) => setTempCustomerName(e.target.value)}
                className="text-xs"
              />
            </div>
            <div>
              <label className="text-muted-foreground font-medium mb-1 block">Order Number</label>
              <Input
                type="text"
                value={tempOrderNumber}
                onChange={(e) => setTempOrderNumber(e.target.value)}
                className="text-xs"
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
        </DialogContent>
      </Dialog>

      {/* Edit Note Modal */}
      <Dialog open={!!editingNoteItemId} onOpenChange={(open) => !open && setEditingNoteItemId(null)}>
        <DialogContent className="max-w-sm p-5 bg-card">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold">Edit Item Note</DialogTitle>
          </DialogHeader>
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
        </DialogContent>
      </Dialog>
    </Card>
  )
}
