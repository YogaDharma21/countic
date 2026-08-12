export interface Product {
  id: string
  name: string
  categoryId: string
  categoryName: string
  price: number
  image: string
  description: string
  badgeColor: string
}

export interface Category {
  id: string
  name: string
  count: number
  iconName: string
}

export interface OrderItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  notes?: string
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  tableNumber: string
  orderType: "Dine In" | "Take Away" | "Delivery"
  items: OrderItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  promoCode?: string
  paymentMethod: string
  status: "On Kitchen Hand" | "All Done" | "To be Served" | "Completed" | "Cancelled"
  createdAt: string
  time: string
}

export interface Promo {
  code: string
  type: "fixed" | "percent"
  value: number
  description: string
}

export interface CashierProfile {
  name: string
  role: string
  avatarUrl: string
  storeName: string
  isOpen: boolean
}

export const INITIAL_CATEGORIES: Category[] = [
  { id: "all", name: "All Menu", count: 110, iconName: "Utensils" },
  { id: "breads", name: "Breads", count: 20, iconName: "Wheat" },
  { id: "cakes", name: "Cakes", count: 20, iconName: "Cake" },
  { id: "donuts", name: "Donuts", count: 20, iconName: "Cookie" },
  { id: "pastries", name: "Pastries", count: 20, iconName: "Croissant" },
  { id: "sandwich", name: "Sandwich", count: 20, iconName: "Sandwich" },
]

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Beef Crowich",
    categoryId: "sandwich",
    categoryName: "Sandwich",
    price: 5.5,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80",
    description: "Savory beef tenderloin slice with crispy croissant pastry, fresh lettuce, and house sauce.",
    badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  {
    id: "prod-2",
    name: "Buttermelt Croissant",
    categoryId: "pastries",
    categoryName: "Pastry",
    price: 4.0,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=80",
    description: "Premium butter croissant with a crispy pastry crust and soft inside will melt away in your mouth!",
    badgeColor: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  },
  {
    id: "prod-3",
    name: "Cereal Cream Donut",
    categoryId: "donuts",
    categoryName: "Donut",
    price: 2.45,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&auto=format&fit=crop&q=80",
    description: "Fluffy glazed donut topped with crunchy cereal cluster flakes and whipped milk cream.",
    badgeColor: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  },
  {
    id: "prod-4",
    name: "Cheesy Cheesecake",
    categoryId: "cakes",
    categoryName: "Cake",
    price: 3.75,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&auto=format&fit=crop&q=80",
    description: "Rich baked New York style cheesecake made with real Hokkaido cream cheese and vanilla bean.",
    badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
  },
  {
    id: "prod-5",
    name: "Cheezy Sourdough",
    categoryId: "breads",
    categoryName: "Bread",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=400&auto=format&fit=crop&q=80",
    description: "Artisanal sourdough bread stuffed with sharp cheddar and melted mozzarella cheese pockets.",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  },
  {
    id: "prod-6",
    name: "Egg Tart",
    categoryId: "pastries",
    categoryName: "Tart",
    price: 3.25,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80",
    description: "Traditional Portuguese egg tart with caramelized custard top and flaky puff pastry shell.",
    badgeColor: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
  },
  {
    id: "prod-7",
    name: "Grains Pan Bread",
    categoryId: "breads",
    categoryName: "Bread",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80",
    description: "Healthy multi-grain loaf packed with flaxseeds, chia, sunflower seeds, and rolled oats.",
    badgeColor: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
  {
    id: "prod-8",
    name: "Spinchoco Roll",
    categoryId: "pastries",
    categoryName: "Pastry",
    price: 4.0,
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400&auto=format&fit=crop&q=80",
    description: "Swirled Danish pastry filled with rich dark Belgian chocolate chunks and cinnamon glaze.",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  {
    id: "prod-9",
    name: "Sliced Black Forest",
    categoryId: "cakes",
    categoryName: "Cake",
    price: 5.0,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop&q=80",
    description: "Decadent dark chocolate sponge layered with sweet maraschino cherries and chantilly cream.",
    badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
  },
  {
    id: "prod-10",
    name: "Solo Floss Bread",
    categoryId: "breads",
    categoryName: "Bread",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&auto=format&fit=crop&q=80",
    description: "Soft savory milk bread topped with savory chicken floss and sweet condensed milk mayo glaze.",
    badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
  },
  {
    id: "prod-11",
    name: "Zoguma Pan Bread",
    categoryId: "breads",
    categoryName: "Bread",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&auto=format&fit=crop&q=80",
    description: "Korean sweet potato pan bread filled with real smooth purple yam paste and honey butter.",
    badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  },
  {
    id: "prod-12",
    name: "Strawberry Cream Roll",
    categoryId: "pastries",
    categoryName: "Pastry",
    price: 3.85,
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&auto=format&fit=crop&q=80",
    description: "Fluffy roll cake loaded with organic strawberries and light whip cream filling.",
    badgeColor: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
  },
]

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-005",
    orderNumber: "#005",
    customerName: "Eloise's Order",
    tableNumber: "Table 05",
    orderType: "Dine In",
    items: [
      {
        id: "item-1",
        productId: "prod-1",
        name: "Beef Crowich",
        price: 5.5,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80",
        quantity: 1,
        notes: "Extra beef slice please",
      },
      {
        id: "item-2",
        productId: "prod-9",
        name: "Sliced Black Forest",
        price: 5.0,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop&q=80",
        quantity: 2,
      },
      {
        id: "item-3",
        productId: "prod-10",
        name: "Solo Floss Bread",
        price: 4.5,
        image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&auto=format&fit=crop&q=80",
        quantity: 1,
      },
    ],
    subtotal: 20.0,
    tax: 2.0,
    discount: 1.0,
    total: 21.0,
    promoCode: "SWEET10",
    paymentMethod: "QRIS",
    status: "On Kitchen Hand",
    createdAt: new Date().toISOString(),
    time: "07:59 AM",
  },
  {
    id: "ord-004",
    orderNumber: "#004",
    customerName: "Mike",
    tableNumber: "Table 04",
    orderType: "Dine In",
    items: [
      {
        id: "item-4",
        productId: "prod-2",
        name: "Buttermelt Croissant",
        price: 4.0,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=80",
        quantity: 2,
      },
    ],
    subtotal: 8.0,
    tax: 0.8,
    discount: 0,
    total: 8.8,
    paymentMethod: "Cash",
    status: "On Kitchen Hand",
    createdAt: new Date().toISOString(),
    time: "10:00 AM",
  },
  {
    id: "ord-003",
    orderNumber: "#003",
    customerName: "Billie",
    tableNumber: "Table 03",
    orderType: "Take Away",
    items: [
      {
        id: "item-5",
        productId: "prod-3",
        name: "Cereal Cream Donut",
        price: 2.45,
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&auto=format&fit=crop&q=80",
        quantity: 4,
      },
    ],
    subtotal: 9.8,
    tax: 0.98,
    discount: 0,
    total: 10.78,
    paymentMethod: "Card",
    status: "All Done",
    createdAt: new Date().toISOString(),
    time: "08:45 AM",
  },
  {
    id: "ord-002",
    orderNumber: "#002",
    customerName: "Richard",
    tableNumber: "Table 02",
    orderType: "Dine In",
    items: [
      {
        id: "item-6",
        productId: "prod-4",
        name: "Cheesy Cheesecake",
        price: 3.75,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&auto=format&fit=crop&q=80",
        quantity: 1,
      },
    ],
    subtotal: 3.75,
    tax: 0.38,
    discount: 0,
    total: 4.13,
    paymentMethod: "QRIS",
    status: "To be Served",
    createdAt: new Date().toISOString(),
    time: "08:15 AM",
  },
  {
    id: "ord-001",
    orderNumber: "#001",
    customerName: "Sharon",
    tableNumber: "Table 01",
    orderType: "Dine In",
    items: [
      {
        id: "item-7",
        productId: "prod-6",
        name: "Egg Tart",
        price: 3.25,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80",
        quantity: 2,
      },
    ],
    subtotal: 6.5,
    tax: 0.65,
    discount: 0,
    total: 7.15,
    paymentMethod: "Cash",
    status: "On Kitchen Hand",
    createdAt: new Date().toISOString(),
    time: "08:00 AM",
  },
]

export const PROMOS: Promo[] = [
  { code: "SWEET10", type: "fixed", value: 1.0, description: "$1.00 OFF Sweet Treats" },
  { code: "BAKERY20", type: "percent", value: 20, description: "20% OFF Total Order" },
  { code: "MORNING", type: "fixed", value: 2.5, description: "$2.50 OFF Morning Special" },
]

export const DB_KEYS = {
  PRODUCTS: "pos_products_v1",
  CATEGORIES: "pos_categories_v1",
  ORDERS: "pos_orders_v1",
  CART: "pos_cart_v1",
  CASHIER: "pos_cashier_v1",
  PROMO: "pos_promo_v1",
}

class POSDatabase {
  private isBrowser: boolean

  constructor() {
    this.isBrowser = typeof window !== "undefined"
  }

  private getItem<T>(key: string, defaultValue: T): T {
    if (!this.isBrowser) return defaultValue
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (!this.isBrowser) return
    try {
      localStorage.setItem(key, JSON.stringify(value))
      // Trigger a custom event so subscribers across the app react instantly
      window.dispatchEvent(new CustomEvent("pos-db-change", { detail: { key } }))
    } catch (err) {
      console.error("POS database write error:", err)
    }
  }

  // --- Products ---
  public getProducts(): Product[] {
    return this.getItem<Product[]>(DB_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  }

  public saveProducts(products: Product[]): void {
    this.setItem(DB_KEYS.PRODUCTS, products)
  }

  public addProduct(product: Omit<Product, "id">): Product {
    const products = this.getProducts()
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
    }
    const updated = [newProduct, ...products]
    this.saveProducts(updated)
    return newProduct
  }

  // --- Categories ---
  public getCategories(): Category[] {
    return this.getItem<Category[]>(DB_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  }

  // --- Orders ---
  public getOrders(): Order[] {
    return this.getItem<Order[]>(DB_KEYS.ORDERS, INITIAL_ORDERS)
  }

  public saveOrders(orders: Order[]): void {
    this.setItem(DB_KEYS.ORDERS, orders)
  }

  public addOrder(order: Omit<Order, "id" | "createdAt">): Order {
    const orders = this.getOrders()
    const newOrder: Order = {
      ...order,
      id: `ord-${String(orders.length + 1).padStart(3, "0")}`,
      createdAt: new Date().toISOString(),
    }
    const updated = [newOrder, ...orders]
    this.saveOrders(updated)
    return newOrder
  }

  public updateOrderStatus(orderId: string, status: Order["status"]): void {
    const orders = this.getOrders()
    const updated = orders.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    this.saveOrders(updated)
  }

  // --- Cart ---
  public getCart(): {
    items: OrderItem[]
    customerName: string
    orderNumber: string
    tableNumber: string
    orderType: "Dine In" | "Take Away" | "Delivery"
    promoCode?: string
    discount: number
  } {
    const defaultCart = {
      items: INITIAL_ORDERS[0].items,
      customerName: "Eloise's Order",
      orderNumber: "#005",
      tableNumber: "Table 05",
      orderType: "Dine In" as const,
      promoCode: "SWEET10",
      discount: 1.0,
    }
    return this.getItem(DB_KEYS.CART, defaultCart)
  }

  public saveCart(cart: ReturnType<POSDatabase["getCart"]>): void {
    this.setItem(DB_KEYS.CART, cart)
  }

  public clearCart(): void {
    const orders = this.getOrders()
    const nextOrderNum = `#${String(orders.length + 1).padStart(3, "0")}`
    this.saveCart({
      items: [],
      customerName: "Customer's Name",
      orderNumber: nextOrderNum,
      tableNumber: "Select Table",
      orderType: "Dine In",
      discount: 0,
      promoCode: undefined,
    })
  }

  // --- Cashier Profile ---
  public getCashierProfile(): CashierProfile {
    return this.getItem<CashierProfile>(DB_KEYS.CASHIER, {
      name: "Jelly Grande",
      role: "Cashier",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      storeName: "Sweetie Bakery POS",
      isOpen: true,
    })
  }

  public updateCashierProfile(profile: Partial<CashierProfile>): void {
    const current = this.getCashierProfile()
    this.setItem(DB_KEYS.CASHIER, { ...current, ...profile })
  }

  // --- Reset Database ---
  public resetDatabase(): void {
    if (!this.isBrowser) return
    localStorage.removeItem(DB_KEYS.PRODUCTS)
    localStorage.removeItem(DB_KEYS.CATEGORIES)
    localStorage.removeItem(DB_KEYS.ORDERS)
    localStorage.removeItem(DB_KEYS.CART)
    localStorage.removeItem(DB_KEYS.CASHIER)
    localStorage.removeItem(DB_KEYS.PROMO)
    window.dispatchEvent(new CustomEvent("pos-db-change", { detail: { key: "reset" } }))
  }
}

export const posDb = new POSDatabase()
