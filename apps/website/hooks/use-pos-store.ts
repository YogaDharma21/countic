"use client"

import { useState, useEffect, useCallback, useSyncExternalStore } from "react"
import { posDb, Product, Category, Order, OrderItem, POSTable, CashierProfile, PROMOS } from "@/lib/db"

const emptySubscribe = () => () => {}

export function usePosStore() {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const [products, setProducts] = useState<Product[]>(() => posDb.getProducts())
  const [categories, setCategories] = useState<Category[]>(() => posDb.getCategories())
  const [orders, setOrders] = useState<Order[]>(() => posDb.getOrders())
  const [tables, setTables] = useState<POSTable[]>(() => posDb.getTables())
  const [cart, setCart] = useState(() => posDb.getCart())
  const [cashier, setCashier] = useState<CashierProfile>(() => posDb.getCashierProfile())
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false)
  const [isSideNavOpen, setIsSideNavOpen] = useState<boolean>(false)
  const [isMobileCartOpen, setIsMobileCartOpen] = useState<boolean>(false)
  const [isPromoModalOpen, setIsPromoModalOpen] = useState<boolean>(false)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("QRIS")
  const [activeTab, setActiveTab] = useState<"pos" | "activity" | "report" | "inventory" | "teams" | "settings">("pos")

  const refreshData = useCallback(() => {
    setProducts(posDb.getProducts())
    setCategories(posDb.getCategories())
    setOrders(posDb.getOrders())
    setTables(posDb.getTables())
    setCart(posDb.getCart())
    setCashier(posDb.getCashierProfile())
  }, [])

  useEffect(() => {
    const handleDbChange = () => {
      refreshData()
    }

    window.addEventListener("pos-db-change", handleDbChange)
    return () => {
      window.removeEventListener("pos-db-change", handleDbChange)
    }
  }, [refreshData])

  // Computed properties
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.categoryId === selectedCategory
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Number((subtotal * 0.1).toFixed(2))
  const total = Math.max(0, Number((subtotal + tax - (cart.discount || 0)).toFixed(2)))

  // Actions
  const addToCart = (product: Product, quantity: number = 1, notes: string = "") => {
    const currentCart = posDb.getCart()
    const existingIndex = currentCart.items.findIndex(
      (item) => item.productId === product.id && item.notes === notes
    )

    let newItems: OrderItem[]
    if (existingIndex >= 0) {
      newItems = currentCart.items.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
      )
    } else {
      const newItem: OrderItem = {
        id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
        notes: notes || undefined,
      }
      newItems = [...currentCart.items, newItem]
    }

    const updatedCart = { ...currentCart, items: newItems }
    posDb.saveCart(updatedCart)
  }

  const updateCartItemQuantity = (itemId: string, delta: number) => {
    const currentCart = posDb.getCart()
    const newItems = currentCart.items
      .map((item) => {
        if (item.id === itemId) {
          const newQty = item.quantity + delta
          return newQty > 0 ? { ...item, quantity: newQty } : null
        }
        return item
      })
      .filter(Boolean) as OrderItem[]

    posDb.saveCart({ ...currentCart, items: newItems })
  }

  const updateCartItemNotes = (itemId: string, notes: string) => {
    const currentCart = posDb.getCart()
    const newItems = currentCart.items.map((item) =>
      item.id === itemId ? { ...item, notes } : item
    )
    posDb.saveCart({ ...currentCart, items: newItems })
  }

  const removeCartItem = (itemId: string) => {
    const currentCart = posDb.getCart()
    const newItems = currentCart.items.filter((item) => item.id !== itemId)
    posDb.saveCart({ ...currentCart, items: newItems })
  }

  const updateCartDetails = (details: Partial<ReturnType<typeof posDb.getCart>>) => {
    const currentCart = posDb.getCart()
    posDb.saveCart({ ...currentCart, ...details })
  }

  const applyPromoCode = (code: string): { success: boolean; message: string } => {
    const promo = PROMOS.find((p) => p.code.toUpperCase() === code.trim().toUpperCase())
    if (!promo) {
      return { success: false, message: "Invalid promo code" }
    }

    let discountVal = 0
    if (promo.type === "fixed") {
      discountVal = promo.value
    } else if (promo.type === "percent") {
      discountVal = (subtotal * promo.value) / 100
    }

    updateCartDetails({
      promoCode: promo.code,
      discount: discountVal,
    })

    return { success: true, message: `Promo applied: ${promo.description}` }
  }

  const removePromoCode = () => {
    updateCartDetails({
      promoCode: undefined,
      discount: 0,
    })
  }

  const placeOrder = (): Order | null => {
    if (cart.items.length === 0) return null

    const timeStr = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })

    const newOrder = posDb.addOrder({
      orderNumber: cart.orderNumber || `#${String(orders.length + 1).padStart(3, "0")}`,
      customerName: cart.customerName || "Customer",
      tableNumber: cart.tableNumber || "Table 01",
      orderType: cart.orderType || "Dine In",
      items: cart.items,
      subtotal,
      tax,
      discount: cart.discount || 0,
      total,
      promoCode: cart.promoCode,
      paymentMethod: selectedPaymentMethod,
      status: "On Kitchen Hand",
      time: timeStr,
    })

    posDb.clearCart()
    return newOrder
  }

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    posDb.updateOrderStatus(orderId, status)
  }

  const updateTable = (tableId: string, updates: Partial<POSTable>) => {
    posDb.updateTable(tableId, updates)
  }

  const addTable = (table: Omit<POSTable, "id">) => {
    posDb.addTable(table)
  }

  const toggleStoreStatus = () => {
    posDb.updateCashierProfile({ isOpen: !cashier.isOpen })
  }

  const resetAllData = () => {
    posDb.resetDatabase()
  }

  return {
    // State
    isMounted,

    // Data
    products,
    filteredProducts,
    categories,
    orders,
    tables,
    activeOrders: orders.filter((o) => o.status !== "Completed" && o.status !== "Cancelled"),
    cart,
    cashier,
    subtotal,
    tax,
    total,
    selectedCategory,
    searchQuery,
    selectedProduct,
    isDetailModalOpen,
    isSideNavOpen,
    isMobileCartOpen,
    isPromoModalOpen,
    isPaymentModalOpen,
    selectedPaymentMethod,
    activeTab,

    // Setters
    setSelectedCategory,
    setSearchQuery,
    setSelectedProduct,
    setIsDetailModalOpen,
    setIsSideNavOpen,
    setIsMobileCartOpen,
    setIsPromoModalOpen,
    setIsPaymentModalOpen,
    setSelectedPaymentMethod,
    setActiveTab,

    // Actions
    addToCart,
    updateCartItemQuantity,
    updateCartItemNotes,
    removeCartItem,
    updateCartDetails,
    applyPromoCode,
    removePromoCode,
    placeOrder,
    updateOrderStatus,
    updateTable,
    addTable,
    toggleStoreStatus,
    resetAllData,
    openProductDetail: (product: Product) => {
      setSelectedProduct(product)
      setIsDetailModalOpen(true)
    },
  }
}
