"use client"

import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ShoppingCart,
  Coffee,
  Activity,
  Package,
  BarChart3,
  Search,
  Plus,
  Minus,
  Check,
  CreditCard,
  QrCode,
  DollarSign,
  Clock,
  ChevronRight,
  TrendingUp,
  RefreshCw,
  Utensils
} from "lucide-react"

// Types
interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
}

interface CartItem {
  product: Product
  quantity: number
}

interface Order {
  id: string
  orderNumber: string
  customerName: string
  table: string
  itemsCount: number
  total: number
  status: "Pending" | "Preparing" | "Ready" | "Completed"
  time: string
}

const SAMPLE_PRODUCTS: Product[] = [
  { id: "p1", name: "Artisanal Espresso", category: "Coffee", price: 3.50, stock: 48 },
  { id: "p2", name: "Oat Milk Flat White", category: "Coffee", price: 4.75, stock: 32 },
  { id: "p3", name: "Butter Croissant", category: "Bakery", price: 3.25, stock: 14 },
  { id: "p4", name: "Avocado Sourdough Toast", category: "Mains", price: 9.50, stock: 8 },
  { id: "p5", name: "Cold Brew Reserve", category: "Drinks", price: 5.00, stock: 25 },
  { id: "p6", name: "Matcha Latte", category: "Drinks", price: 5.50, stock: 19 },
]

const INITIAL_ORDERS: Order[] = [
  { id: "o1", orderNumber: "#1042", customerName: "Sarah M.", table: "Table 04", itemsCount: 3, total: 17.75, status: "Pending", time: "2 min ago" },
  { id: "o2", orderNumber: "#1041", customerName: "Alex K.", table: "Table 02", itemsCount: 2, total: 11.50, status: "Preparing", time: "8 min ago" },
  { id: "o3", orderNumber: "#1040", customerName: "David R.", table: "Takeout", itemsCount: 1, total: 4.75, status: "Ready", time: "14 min ago" },
]

export function PosPreviewTabs() {
  const [activeTab, setActiveTab] = React.useState<"pos" | "activity" | "inventory" | "reports">("pos")
  
  // POS Terminal State
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All")
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [cart, setCart] = React.useState<CartItem[]>([
    { product: SAMPLE_PRODUCTS[0], quantity: 2 },
    { product: SAMPLE_PRODUCTS[2], quantity: 1 }
  ])
  const [paymentMethod, setPaymentMethod] = React.useState<"cash" | "card" | "qr">("card")

  // Activity State
  const [orders, setOrders] = React.useState<Order[]>(INITIAL_ORDERS)

  // Inventory State
  const [inventory, setInventory] = React.useState<Product[]>(SAMPLE_PRODUCTS)

  // Cart Handlers
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id)
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const nextQty = item.quantity + delta
        return nextQty > 0 ? { ...item, quantity: nextQty } : null
      }
      return item
    }).filter(Boolean) as CartItem[])
  }

  // Calculated totals
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  const tax = subtotal * 0.10
  const total = subtotal + tax

  // Order Status Handler
  const updateOrderStatus = (orderId: string, nextStatus: Order["status"]) => {
    setOrders(prev => prev.map(ord => ord.id === orderId ? { ...ord, status: nextStatus } : ord))
  }

  // Inventory Stock Handler
  const adjustStock = (id: string, delta: number) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item))
  }

  const filteredProducts = inventory.filter(p => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory
    const matchesQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCat && matchesQuery
  })

  return (
    <section id="demo" className="py-16 md:py-24 border-b border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="font-mono text-xs uppercase tracking-widest mb-3 border-foreground/20 text-foreground">
            Live Application Preview
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Experience Countic POS in Action
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Interactive demo mirroring the core POS system features. Test order processing, kitchen workflows, stock tracking, and sales reports below.
          </p>
        </div>

        {/* Outer Application Frame */}
        <div className="rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full border border-foreground/30 bg-foreground/10" />
              <span className="size-3 rounded-full border border-foreground/30 bg-foreground/10" />
              <span className="size-3 rounded-full border border-foreground/30 bg-foreground/10" />
              <span className="ml-2 font-semibold text-foreground/80">countic-pos-v2.0 // TERMINAL_01</span>
            </div>

            {/* Navigation Tabs Header */}
            <div className="flex items-center gap-1 bg-background border border-border rounded-lg p-0.5">
              <button
                onClick={() => setActiveTab("pos")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "pos" ? "bg-foreground text-background font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShoppingCart className="size-3.5" />
                <span className="hidden sm:inline">POS Terminal</span>
              </button>

              <button
                onClick={() => setActiveTab("activity")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "activity" ? "bg-foreground text-background font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Activity className="size-3.5" />
                <span className="hidden sm:inline">Kitchen & Orders</span>
              </button>

              <button
                onClick={() => setActiveTab("inventory")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "inventory" ? "bg-foreground text-background font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Package className="size-3.5" />
                <span className="hidden sm:inline">Inventory</span>
              </button>

              <button
                onClick={() => setActiveTab("reports")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "reports" ? "bg-foreground text-background font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <BarChart3 className="size-3.5" />
                <span className="hidden sm:inline">Analytics</span>
              </button>
            </div>
          </div>

          {/* TAB 1: POS TERMINAL */}
          {activeTab === "pos" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
              {/* Left Catalog Area */}
              <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between">
                <div>
                  {/* Category Pills & Search */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                      {["All", "Coffee", "Bakery", "Mains", "Drinks"].map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-md text-xs font-mono uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                            selectedCategory === cat
                              ? "bg-foreground text-background font-bold"
                              : "border border-border bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full sm:w-56">
                      <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Search items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 text-xs font-mono h-9"
                      />
                    </div>
                  </div>

                  {/* Product Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredProducts.map(product => (
                      <div
                        key={product.id}
                        onClick={() => addToCart(product)}
                        className="group flex flex-col justify-between p-3.5 rounded-xl border border-border bg-card hover:border-foreground/40 transition-all cursor-pointer shadow-xs active:scale-[0.98]"
                      >
                        <div>
                          <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">{product.category}</span>
                          <h4 className="font-semibold text-sm text-foreground mt-0.5 group-hover:underline leading-tight">{product.name}</h4>
                        </div>
                        <div className="flex items-center justify-between mt-4 pt-2 border-t border-border/40">
                          <span className="font-mono text-sm font-bold text-foreground">${product.price.toFixed(2)}</span>
                          <Button size="sm" variant="outline" className="size-7 p-0 border-border">
                            <Plus className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-border/50 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
                  <span>Showing {filteredProducts.length} items</span>
                  <span>Click product to add to current order</span>
                </div>
              </div>

              {/* Right Order Summary Panel */}
              <div className="lg:col-span-4 p-4 sm:p-6 bg-muted/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
                    <div>
                      <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-foreground">Current Order</h3>
                      <span className="text-xs text-muted-foreground font-mono">Order #1043 • Dine In</span>
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      {cart.reduce((s, i) => s + i.quantity, 0)} Items
                    </Badge>
                  </div>

                  {/* Cart Items List */}
                  <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                    {cart.length === 0 ? (
                      <div className="py-12 text-center text-xs font-mono text-muted-foreground">
                        Order cart is empty
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.product.id} className="flex items-center justify-between p-2.5 rounded-lg border border-border/80 bg-background text-xs">
                          <div className="flex-1 min-w-0 pr-2">
                            <h5 className="font-semibold truncate text-foreground">{item.product.name}</h5>
                            <span className="font-mono text-muted-foreground">${item.product.price.toFixed(2)} each</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="size-6 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="font-mono font-bold w-4 text-center text-foreground">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="size-6 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Calculation & Checkout */}
                <div className="border-t border-border pt-4 mt-4 space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-foreground pt-1 border-t border-border/60">
                    <span>Total Amount</span>
                    <span>${total.toFixed(2)}</span>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="pt-3">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-2 font-semibold">Payment Method</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => setPaymentMethod("card")}
                        className={`flex flex-col items-center justify-center p-2 rounded-md border text-[11px] font-mono cursor-pointer transition-colors ${
                          paymentMethod === "card" ? "border-foreground bg-foreground text-background font-bold" : "border-border bg-card text-muted-foreground"
                        }`}
                      >
                        <CreditCard className="size-3.5 mb-1" />
                        <span>Card</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod("cash")}
                        className={`flex flex-col items-center justify-center p-2 rounded-md border text-[11px] font-mono cursor-pointer transition-colors ${
                          paymentMethod === "cash" ? "border-foreground bg-foreground text-background font-bold" : "border-border bg-card text-muted-foreground"
                        }`}
                      >
                        <DollarSign className="size-3.5 mb-1" />
                        <span>Cash</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod("qr")}
                        className={`flex flex-col items-center justify-center p-2 rounded-md border text-[11px] font-mono cursor-pointer transition-colors ${
                          paymentMethod === "qr" ? "border-foreground bg-foreground text-background font-bold" : "border-border bg-card text-muted-foreground"
                        }`}
                      >
                        <QrCode className="size-3.5 mb-1" />
                        <span>QR Pay</span>
                      </button>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      alert(`Order #1043 processed successfully via ${paymentMethod.toUpperCase()}! Total: $${total.toFixed(2)}`)
                      setCart([])
                    }}
                    disabled={cart.length === 0}
                    className="w-full h-11 mt-3 font-mono text-xs uppercase font-bold tracking-wider cursor-pointer"
                  >
                    Complete Transaction (${total.toFixed(2)})
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: KITCHEN & ACTIVITY */}
          {activeTab === "activity" && (
            <div className="p-4 sm:p-6 min-h-[580px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                  <div>
                    <h3 className="font-mono text-lg font-bold text-foreground">Live Kitchen Order Display</h3>
                    <p className="text-xs text-muted-foreground font-mono">Real-time status updates synced between cashier and kitchen staff</p>
                  </div>
                  <Button size="sm" variant="outline" className="font-mono text-xs gap-1.5">
                    <RefreshCw className="size-3.5" />
                    <span>Auto-Sync Active</span>
                  </Button>
                </div>

                {/* Orders Queue Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {orders.map(order => (
                    <div key={order.id} className="rounded-xl border border-border bg-card p-4 flex flex-col justify-between shadow-xs">
                      <div>
                        <div className="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
                          <span className="font-mono font-extrabold text-sm text-foreground">{order.orderNumber}</span>
                          <Badge
                            variant="outline"
                            className={`font-mono text-[10px] uppercase tracking-wider ${
                              order.status === "Pending" ? "border-foreground/80 bg-foreground/10 text-foreground" :
                              order.status === "Preparing" ? "border-foreground bg-foreground text-background" :
                              "border-border text-muted-foreground"
                            }`}
                          >
                            {order.status}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-xs font-mono">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Customer:</span>
                            <span className="font-semibold text-foreground">{order.customerName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Location:</span>
                            <span className="font-semibold text-foreground">{order.table}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Items:</span>
                            <span className="font-semibold text-foreground">{order.itemsCount} Items</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Placed:</span>
                            <span className="text-muted-foreground">{order.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-border/60 flex items-center gap-2">
                        {order.status === "Pending" && (
                          <Button onClick={() => updateOrderStatus(order.id, "Preparing")} size="sm" className="w-full font-mono text-xs cursor-pointer">
                            Start Preparation
                          </Button>
                        )}
                        {order.status === "Preparing" && (
                          <Button onClick={() => updateOrderStatus(order.id, "Ready")} size="sm" variant="outline" className="w-full font-mono text-xs border-foreground cursor-pointer">
                            Mark Ready
                          </Button>
                        )}
                        {order.status === "Ready" && (
                          <Button onClick={() => updateOrderStatus(order.id, "Completed")} size="sm" variant="ghost" className="w-full font-mono text-xs cursor-pointer">
                            Complete Order
                          </Button>
                        )}
                        {order.status === "Completed" && (
                          <span className="w-full text-center text-xs font-mono text-muted-foreground">Order Closed</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>Active Table Layout: 8 Tables Online</span>
                <span>Average Kitchen Prep Time: 4.2 mins</span>
              </div>
            </div>
          )}

          {/* TAB 3: INVENTORY */}
          {activeTab === "inventory" && (
            <div className="p-4 sm:p-6 min-h-[580px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                  <div>
                    <h3 className="font-mono text-lg font-bold text-foreground">Stock & Inventory Controller</h3>
                    <p className="text-xs text-muted-foreground font-mono">Automated real-time stock deduction per transaction</p>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs">
                    6 Products Managed
                  </Badge>
                </div>

                <div className="rounded-xl border border-border overflow-hidden bg-card">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-muted/50 border-b border-border uppercase text-[11px] text-muted-foreground">
                      <tr>
                        <th className="p-3">Product Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Unit Price</th>
                        <th className="p-3">Current Stock</th>
                        <th className="p-3">Stock Status</th>
                        <th className="p-3 text-right">Stock Adjust</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {inventory.map(item => {
                        const isLow = item.stock <= 10
                        return (
                          <tr key={item.id} className="hover:bg-muted/20">
                            <td className="p-3 font-semibold text-foreground">{item.name}</td>
                            <td className="p-3 text-muted-foreground">{item.category}</td>
                            <td className="p-3 text-foreground">${item.price.toFixed(2)}</td>
                            <td className="p-3 font-bold text-foreground">{item.stock} units</td>
                            <td className="p-3">
                              <Badge
                                variant="outline"
                                className={`text-[10px] uppercase font-mono ${
                                  isLow ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground"
                                }`}
                              >
                                {isLow ? "Low Stock Alert" : "Optimal Stock"}
                              </Badge>
                            </td>
                            <td className="p-3 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => adjustStock(item.id, -5)}
                                  className="size-7 rounded border border-border flex items-center justify-center hover:bg-muted cursor-pointer"
                                >
                                  -5
                                </button>
                                <button
                                  onClick={() => adjustStock(item.id, 10)}
                                  className="size-7 rounded border border-border flex items-center justify-center hover:bg-muted cursor-pointer"
                                >
                                  +10
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>Inventory valuation: $8,420.00</span>
                <span>Automatic Low-Stock Reorder Triggers: Enabled</span>
              </div>
            </div>
          )}

          {/* TAB 4: REPORTS */}
          {activeTab === "reports" && (
            <div className="p-4 sm:p-6 min-h-[580px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                  <div>
                    <h3 className="font-mono text-lg font-bold text-foreground">Revenue & Sales Analytics</h3>
                    <p className="text-xs text-muted-foreground font-mono">Live business metrics aggregated across all POS terminals</p>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs">
                    Today&apos;s Summary
                  </Badge>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-xl border border-border bg-card">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Gross Sales Today</span>
                    <h4 className="font-mono text-2xl font-black text-foreground mt-1">$2,840.50</h4>
                    <span className="font-mono text-[10px] text-muted-foreground mt-1 block">+14.2% vs yesterday</span>
                  </div>

                  <div className="p-4 rounded-xl border border-border bg-card">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Completed Transactions</span>
                    <h4 className="font-mono text-2xl font-black text-foreground mt-1">142 Orders</h4>
                    <span className="font-mono text-[10px] text-muted-foreground mt-1 block">Peak hour: 12:00 - 13:00</span>
                  </div>

                  <div className="p-4 rounded-xl border border-border bg-card">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Average Order Value</span>
                    <h4 className="font-mono text-2xl font-black text-foreground mt-1">$20.00</h4>
                    <span className="font-mono text-[10px] text-muted-foreground mt-1 block">3.2 items per ticket</span>
                  </div>
                </div>

                {/* Category Sales Breakdown Bars */}
                <div className="rounded-xl border border-border bg-card p-4 space-y-4 font-mono text-xs">
                  <h4 className="font-bold text-foreground uppercase tracking-wider">Category Revenue Distribution</h4>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1 text-muted-foreground">
                        <span>Coffee & Espresso (48%)</span>
                        <span className="text-foreground font-semibold">$1,363.44</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-foreground w-[48%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1 text-muted-foreground">
                        <span>Pastries & Bakery (26%)</span>
                        <span className="text-foreground font-semibold">$738.53</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-foreground/70 w-[26%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1 text-muted-foreground">
                        <span>Cold Drinks & Teas (18%)</span>
                        <span className="text-foreground font-semibold">$511.29</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-foreground/40 w-[18%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>Real-time CSV export ready</span>
                <span>Next automated Z-Report: 23:59</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
