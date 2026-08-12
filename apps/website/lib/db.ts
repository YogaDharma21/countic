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
  paymentStatus?: "Paid" | "Unpaid"
  queueStatus?: "Active" | "Closed"
  createdAt: string
  time: string
  dateStr?: string
}

export interface POSTable {
  id: string
  name: string
  floor: "1st Floor" | "2nd Floor" | "3rd Floor"
  capacity: 2 | 4 | 12
  guestCount: number
  customerName?: string
  time?: string
  status: "Available" | "Served" | "Reserved"
  orderNumber?: string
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

export const INITIAL_TABLES: POSTable[] = [
  // 1st Floor - 2 Persons
  { id: "t-01", name: "T-01", floor: "1st Floor", capacity: 2, guestCount: 2, customerName: "Sharon", time: "09:00 AM", status: "Served", orderNumber: "#001" },
  { id: "t-02", name: "T-02", floor: "1st Floor", capacity: 2, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-03", name: "T-03", floor: "1st Floor", capacity: 2, guestCount: 2, customerName: "Billie", time: "09:00 AM", status: "Served", orderNumber: "#003" },
  { id: "t-04", name: "T-04", floor: "1st Floor", capacity: 2, guestCount: 1, customerName: "Mike", time: "09:00 AM", status: "Served", orderNumber: "#004" },
  { id: "t-05", name: "T-05", floor: "1st Floor", capacity: 2, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-06", name: "T-06", floor: "1st Floor", capacity: 2, guestCount: 0, time: "--:--", status: "Available" },
  
  // 1st Floor - 4 Persons
  { id: "t-07", name: "T-07", floor: "1st Floor", capacity: 4, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-08", name: "T-08", floor: "1st Floor", capacity: 4, guestCount: 3, customerName: "Hyacinth", time: "01:00 PM", status: "Reserved" },
  { id: "t-09", name: "T-09", floor: "1st Floor", capacity: 4, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-10", name: "T-10", floor: "1st Floor", capacity: 4, guestCount: 4, customerName: "Justin", time: "09:30 AM", status: "Served", orderNumber: "#007" },
  
  // 1st Floor - Max 12 Persons
  { id: "t-11", name: "T-11", floor: "1st Floor", capacity: 12, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-12", name: "T-12", floor: "1st Floor", capacity: 12, guestCount: 5, customerName: "Clark", time: "09:00 AM", status: "Served" },
  { id: "t-13", name: "T-13", floor: "1st Floor", capacity: 12, guestCount: 10, customerName: "Meera", time: "01:00 PM", status: "Reserved" },
  { id: "t-14", name: "T-14", floor: "1st Floor", capacity: 12, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-15", name: "T-15", floor: "1st Floor", capacity: 12, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-16", name: "T-16", floor: "1st Floor", capacity: 12, guestCount: 12, customerName: "Wendy", time: "02:00 PM", status: "Reserved" },

  // 2nd Floor
  { id: "t-201", name: "T-21", floor: "2nd Floor", capacity: 2, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-202", name: "T-22", floor: "2nd Floor", capacity: 4, guestCount: 3, customerName: "Alex", time: "11:00 AM", status: "Served" },
  { id: "t-203", name: "T-23", floor: "2nd Floor", capacity: 12, guestCount: 8, customerName: "Team Lunch", time: "12:30 PM", status: "Reserved" },

  // 3rd Floor
  { id: "t-301", name: "T-31", floor: "3rd Floor", capacity: 4, guestCount: 0, time: "--:--", status: "Available" },
  { id: "t-302", name: "T-32", floor: "3rd Floor", capacity: 12, guestCount: 0, time: "--:--", status: "Available" },
]

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-006",
    orderNumber: "#006",
    customerName: "Francois",
    tableNumber: "Table: 06",
    orderType: "Dine In",
    items: [
      { id: "it-1", productId: "prod-1", name: "Beef Crowich", price: 5.5, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80", quantity: 2 },
      { id: "it-2", productId: "prod-9", name: "Sliced Black Forest", price: 5.0, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "it-3", productId: "prod-10", name: "Solo Floss Bread", price: 4.5, image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&auto=format&fit=crop&q=80", quantity: 1 },
    ],
    subtotal: 20.0,
    tax: 0,
    discount: 0,
    total: 20.0,
    paymentMethod: "QRIS",
    status: "On Kitchen Hand",
    paymentStatus: "Paid",
    queueStatus: "Active",
    createdAt: "2024-05-29T09:15:00.000Z",
    time: "09:15 AM",
    dateStr: "Wed, 29 May 2024",
  },
  {
    id: "ord-005",
    orderNumber: "#005",
    customerName: "Eloise",
    tableNumber: "Table: 05",
    orderType: "Dine In",
    items: [
      { id: "item-1", productId: "prod-1", name: "Beef Crowich", price: 5.5, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80", quantity: 1, notes: "Extra beef slice please" },
      { id: "item-2", productId: "prod-9", name: "Sliced Black Forest", price: 5.0, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop&q=80", quantity: 2 },
      { id: "item-3", productId: "prod-10", name: "Solo Floss Bread", price: 4.5, image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&auto=format&fit=crop&q=80", quantity: 1 },
    ],
    subtotal: 20.0,
    tax: 0,
    discount: 0.65,
    total: 19.35,
    promoCode: "SWEET10",
    paymentMethod: "QRIS",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-29T09:00:00.000Z",
    time: "09:00 AM",
    dateStr: "Wed, 29 May 2024",
  },
  {
    id: "ord-004",
    orderNumber: "#004",
    customerName: "Mike",
    tableNumber: "Table: 04",
    orderType: "Dine In",
    items: [
      { id: "item-4", productId: "prod-1", name: "Beef Crowich", price: 5.5, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "item-4b", productId: "prod-7", name: "Grains Pan Bread", price: 4.5, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "item-4c", productId: "prod-5", name: "Cheezy Sourdough", price: 4.5, image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "item-4d", productId: "prod-9", name: "Sliced Black Forest", price: 5.0, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop&q=80", quantity: 1 },
    ],
    subtotal: 25.0,
    tax: 0,
    discount: 0,
    total: 25.0,
    paymentMethod: "Cash",
    status: "On Kitchen Hand",
    paymentStatus: "Paid",
    queueStatus: "Active",
    createdAt: "2024-05-29T08:15:00.000Z",
    time: "08:15 AM",
    dateStr: "Wed, 29 May 2024",
  },
  {
    id: "ord-003",
    orderNumber: "#003",
    customerName: "Billie",
    tableNumber: "Table: 03",
    orderType: "Take Away",
    items: [
      { id: "item-5", productId: "prod-1", name: "Beef Crowich", price: 5.5, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "item-5b", productId: "prod-3", name: "Cereal Cream Donut", price: 2.45, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&auto=format&fit=crop&q=80", quantity: 1 },
      { id: "item-5c", productId: "prod-5", name: "Cheezy Sourdough", price: 4.5, image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=400&auto=format&fit=crop&q=80", quantity: 1 },
    ],
    subtotal: 31.5,
    tax: 0,
    discount: 0,
    total: 31.5,
    paymentMethod: "Card",
    status: "All Done",
    paymentStatus: "Paid",
    queueStatus: "Active",
    createdAt: "2024-05-29T08:45:00.000Z",
    time: "08:45 AM",
    dateStr: "Wed, 29 May 2024",
  },
  // Additional Past History Records matching Image 3
  {
    id: "hist-001",
    orderNumber: "001",
    customerName: "George",
    tableNumber: "Table 01",
    orderType: "Dine In",
    items: [],
    subtotal: 35.0,
    tax: 0,
    discount: 0,
    total: 35.0,
    paymentMethod: "Card",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T08:00:00.000Z",
    time: "08:00 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-002",
    orderNumber: "002",
    customerName: "Charlie",
    tableNumber: "Table 02",
    orderType: "Dine In",
    items: [],
    subtotal: 12.5,
    tax: 0,
    discount: 0,
    total: 12.5,
    paymentMethod: "Cash",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T08:17:00.000Z",
    time: "08:17 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-003",
    orderNumber: "003",
    customerName: "Hyacinth",
    tableNumber: "Table 03",
    orderType: "Dine In",
    items: [],
    subtotal: 15.25,
    tax: 0,
    discount: 0,
    total: 15.25,
    paymentMethod: "QRIS",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T08:30:00.000Z",
    time: "08:30 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-004",
    orderNumber: "004",
    customerName: "Francesca",
    tableNumber: "Table 04",
    orderType: "Dine In",
    items: [],
    subtotal: 22.1,
    tax: 0,
    discount: 0,
    total: 22.1,
    paymentMethod: "QRIS",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T08:35:00.000Z",
    time: "08:35 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-005",
    orderNumber: "005",
    customerName: "Eliza",
    tableNumber: "Table 05",
    orderType: "Dine In",
    items: [],
    subtotal: 12.25,
    tax: 0,
    discount: 0,
    total: 12.25,
    paymentMethod: "Cash",
    status: "Cancelled",
    paymentStatus: "Unpaid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T08:42:00.000Z",
    time: "08:42 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-006",
    orderNumber: "006",
    customerName: "Jelly",
    tableNumber: "Table 06",
    orderType: "Dine In",
    items: [],
    subtotal: 64.0,
    tax: 0,
    discount: 0,
    total: 64.0,
    paymentMethod: "Card",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T09:00:00.000Z",
    time: "09:00 AM",
    dateStr: "25/05/2024",
  },
  {
    id: "hist-007",
    orderNumber: "007",
    customerName: "Justin",
    tableNumber: "Table 07",
    orderType: "Dine In",
    items: [],
    subtotal: 21.5,
    tax: 0,
    discount: 0,
    total: 21.5,
    paymentMethod: "QRIS",
    status: "Completed",
    paymentStatus: "Paid",
    queueStatus: "Closed",
    createdAt: "2024-05-25T11:20:00.000Z",
    time: "11:20 AM",
    dateStr: "25/05/2024",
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
  TABLES: "pos_tables_v1",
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

  // --- Tables ---
  public getTables(): POSTable[] {
    return this.getItem<POSTable[]>(DB_KEYS.TABLES, INITIAL_TABLES)
  }

  public saveTables(tables: POSTable[]): void {
    this.setItem(DB_KEYS.TABLES, tables)
  }

  public updateTable(tableId: string, updates: Partial<POSTable>): void {
    const tables = this.getTables()
    const updated = tables.map((t) => (t.id === tableId ? { ...t, ...updates } : t))
    this.saveTables(updated)
  }

  public addTable(table: Omit<POSTable, "id">): POSTable {
    const tables = this.getTables()
    const newTable: POSTable = {
      ...table,
      id: `t-${Date.now()}`,
    }
    const updated = [...tables, newTable]
    this.saveTables(updated)
    return newTable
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
      queueStatus: "Active",
      paymentStatus: "Paid",
    }
    const updated = [newOrder, ...orders]
    this.saveOrders(updated)
    return newOrder
  }

  public updateOrderStatus(orderId: string, status: Order["status"]): void {
    const orders = this.getOrders()
    const updated = orders.map((ord) => {
      if (ord.id === orderId) {
        const queueStatus: Order["queueStatus"] =
          status === "Completed" || status === "Cancelled" ? "Closed" : "Active"
        return { ...ord, status, queueStatus }
      }
      return ord
    })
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
      customerName: "Eloise",
      orderNumber: "#005",
      tableNumber: "Table 05",
      orderType: "Dine In" as const,
      promoCode: "SWEET10",
      discount: 0.65,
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
      customerName: "Customer",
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
    localStorage.removeItem(DB_KEYS.TABLES)
    localStorage.removeItem(DB_KEYS.CART)
    localStorage.removeItem(DB_KEYS.CASHIER)
    localStorage.removeItem(DB_KEYS.PROMO)
    window.dispatchEvent(new CustomEvent("pos-db-change", { detail: { key: "reset" } }))
  }
}

export const posDb = new POSDatabase()
