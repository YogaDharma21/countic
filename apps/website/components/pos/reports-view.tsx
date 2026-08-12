"use client"

import { useState } from "react"
import {
  Download,
  Calendar,
  Clock,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
  Users,
  DollarSign,
  PieChart,
  FileSpreadsheet,
  X,
} from "lucide-react"
import { Order } from "@/lib/db"
import { Button } from "@/components/ui/button"

interface ReportsViewProps {
  orders: Order[]
}

export function ReportsView({ orders }: ReportsViewProps) {
  const [datePeriod, setDatePeriod] = useState<"Monthly" | "Weekly" | "Daily" | "Yearly">("Monthly")
  const [showGraph, setShowGraph] = useState<boolean>(true)
  const [graphMetric, setGraphMetric] = useState<string>("Total Sales Amount")
  const [favoriteSearch, setFavoriteSearch] = useState<string>("")
  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<Order | null>(null)

  // Dates for bottom orders table
  const [startDate, setStartDate] = useState("2024-05-25")
  const [endDate, setEndDate] = useState("2024-05-29")
  const [historySearch, setHistorySearch] = useState("")

  // Favorite product list data matching mockup
  const FAVORITE_PRODUCTS = [
    {
      id: "fav-1",
      name: "Buttermelt Croissant",
      categoryName: "Pastry",
      categoryBadge: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&auto=format&fit=crop&q=80",
      totalOrders: "183 Times",
    },
    {
      id: "fav-2",
      name: "Beef Crowich",
      categoryName: "Sandwich",
      categoryBadge: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&auto=format&fit=crop&q=80",
      totalOrders: "160 Times",
    },
    {
      id: "fav-3",
      name: "Sliced Blackforest",
      categoryName: "Cake",
      categoryBadge: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&auto=format&fit=crop&q=80",
      totalOrders: "125 Times",
    },
    {
      id: "fav-4",
      name: "Solo Floss Bread",
      categoryName: "Bread",
      categoryBadge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
      image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=200&auto=format&fit=crop&q=80",
      totalOrders: "119 Times",
    },
  ]

  const filteredFavorites = FAVORITE_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(favoriteSearch.toLowerCase())
  )

  const filteredOrders = orders.filter((o) =>
    o.customerName.toLowerCase().includes(historySearch.toLowerCase()) ||
    o.orderNumber.toLowerCase().includes(historySearch.toLowerCase())
  )

  // Export CSV Handler
  const handleExportReport = () => {
    const headers = ["Order #", "Date & Time", "Customer", "Status", "Amount ($)", "Payment Status"]
    const rows = filteredOrders.map((o) => [
      o.orderNumber,
      `${o.dateStr || "29/05/2024"} - ${o.time}`,
      `"${o.customerName}"`,
      o.status,
      o.total.toFixed(2),
      o.paymentStatus || "Paid",
    ])

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `Bakehouse_Sales_Report_${datePeriod}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 bg-card rounded-md border border-border shadow-xs">
      {/* Top Header Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Report</h1>
          <p className="text-xs text-muted-foreground">
            Sales overview, revenue performance analytics, and top product trends.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Download Button */}
          <Button
            onClick={handleExportReport}
            className="flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-xs"
          >
            <span>Download</span>
            <Download className="size-3.5" />
          </Button>

          {/* Date Period Dropdown */}
          <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs text-foreground">
            <span className="text-muted-foreground font-medium">Date Periode:</span>
            <select
              value={datePeriod}
              onChange={(e) => setDatePeriod(e.target.value as typeof datePeriod)}
              className="bg-transparent font-bold text-foreground outline-none cursor-pointer"
            >
              <option value="Monthly">Monthly</option>
              <option value="Weekly">Weekly</option>
              <option value="Daily">Daily</option>
              <option value="Yearly">Yearly</option>
            </select>
            <Calendar className="size-3.5 text-blue-600" />
          </div>

          {/* Show Graph Toggle */}
          <div className="flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs">
            <span className="font-bold text-foreground">Show Graph</span>
            <button
              onClick={() => setShowGraph(!showGraph)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                showGraph ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-700"
              }`}
            >
              <span
                className={`pointer-events-none inline-block size-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  showGraph ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metrics Cards (Matching Image 3 Mockup) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Total Sales Amount */}
        <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <DollarSign className="size-3" />
              </span>
              Total Sales Amount
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">12,650.00</span>
            <span className="text-xs font-bold text-muted-foreground">USD</span>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-border pt-2">
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              + USD 1,543.30
            </span>
            <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
              12.2 % <ArrowUpRight className="size-3.5 ml-0.5" />
            </span>
          </div>
        </div>

        {/* Card 2: Total Product Sales */}
        <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <ShoppingBag className="size-3" />
              </span>
              Total Product Sales
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">1,250</span>
            <span className="text-xs font-bold text-muted-foreground">Items</span>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-border pt-2">
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              + 125 Items
            </span>
            <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
              10 % <ArrowUpRight className="size-3.5 ml-0.5" />
            </span>
          </div>
        </div>

        {/* Card 3: Total Customers */}
        <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <Users className="size-3" />
              </span>
              Total Customers
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">400</span>
            <span className="text-xs font-bold text-muted-foreground">Persons</span>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-border pt-2">
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
              - 5 Persons
            </span>
            <span className="flex items-center text-xs font-bold text-rose-600 dark:text-rose-400">
              0.02 % <ArrowDownRight className="size-3.5 ml-0.5" />
            </span>
          </div>
        </div>

        {/* Card 4: Net Profit */}
        <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <DollarSign className="size-3" />
              </span>
              Net Profit
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">12,650.00</span>
            <span className="text-xs font-bold text-muted-foreground">USD</span>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-border pt-2">
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              + USD 3,792
            </span>
            <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
              0.3 % <ArrowUpRight className="size-3.5 ml-0.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Middle Section: Report Graph & Favorite Product */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Report Graph (8 cols) */}
        {showGraph && (
          <div className="lg:col-span-7 flex flex-col justify-between rounded-md border border-border bg-card p-4 shadow-2xs">
            {/* Graph Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-blue-600" />
                <h3 className="text-sm font-bold text-foreground">Report Graph</h3>
              </div>

              <select
                value={graphMetric}
                onChange={(e) => setGraphMetric(e.target.value)}
                className="rounded-md border border-border bg-muted/30 px-3 py-1 text-xs font-bold text-foreground outline-none focus:border-blue-600"
              >
                <option value="Total Sales Amount">Total Sales Amount</option>
                <option value="Total Product Sales">Total Product Sales</option>
                <option value="Total Customers">Total Customers</option>
                <option value="Net Profit">Net Profit</option>
              </select>
            </div>

            {/* SVG Bezier Area Chart */}
            <div className="relative w-full h-48 my-2">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Grid horizontal dashed lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="4 4" />
                <line x1="0" y1="75" x2="500" y2="75" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="4 4" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="4 4" />

                {/* Filled Spline Path */}
                <path
                  d="M 0,75 Q 35,70 70,40 T 140,25 T 210,65 T 280,45 T 350,80 T 420,50 T 500,90 L 500,150 L 0,150 Z"
                  fill="url(#blueGradient)"
                />

                {/* Spline Stroke Line */}
                <path
                  d="M 0,75 Q 35,70 70,40 T 140,25 T 210,65 T 280,45 T 350,80 T 420,50 T 500,90"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* End Point Indicator */}
                <circle cx="500" cy="90" r="4" fill="#2563EB" />
              </svg>
            </div>

            {/* Bottom Graph Stats */}
            <div className="grid grid-cols-3 gap-3 border-t border-border pt-3 mt-2 text-xs">
              <div className="flex flex-col rounded-md border border-border bg-muted/20 p-2.5">
                <span className="text-muted-foreground font-semibold">Amount</span>
                <span className="text-sm font-bold text-foreground mt-0.5">
                  12,650.00 <span className="text-[10px] text-muted-foreground font-normal">USD</span>
                </span>
              </div>

              <div className="flex flex-col rounded-md border border-border bg-muted/20 p-2.5">
                <span className="text-muted-foreground font-semibold">Growth</span>
                <span className="text-sm font-bold text-foreground mt-0.5">
                  + 1,543.30 <span className="text-[10px] text-muted-foreground font-normal">USD</span>
                </span>
              </div>

              <div className="flex flex-col rounded-md border border-border bg-muted/20 p-2.5">
                <span className="text-muted-foreground font-semibold">Growth Percentage</span>
                <span className="text-sm font-bold text-foreground mt-0.5">
                  ↑ 12.2 <span className="text-[10px] text-muted-foreground font-normal">Percent (%)</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Right Column: Favorite Product (5 cols if graph shown, 12 cols if hidden) */}
        <div className={`${showGraph ? "lg:col-span-5" : "lg:col-span-12"} flex flex-col justify-between rounded-md border border-border bg-card p-4 shadow-2xs`}>
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-blue-600" />
                <h3 className="text-sm font-bold text-foreground">Favorite Product</h3>
              </div>

              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={favoriteSearch}
                  onChange={(e) => setFavoriteSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-28 rounded-md border border-border bg-muted/30 py-1 pl-8 pr-2 text-xs text-foreground outline-none focus:w-36 transition-all focus:border-blue-600"
                />
              </div>
            </div>

            {/* Favorite Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-foreground">
                <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold text-[11px]">
                  <tr>
                    <th className="p-2 w-12 text-center">Img</th>
                    <th className="p-2 text-center">Product Name</th>
                    <th className="p-2 text-right">Total Orders</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredFavorites.map((p) => (
                    <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                      <td className="p-2 text-center">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="size-8 rounded-md object-cover bg-slate-100 mx-auto"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <div className="font-bold text-foreground">{p.name}</div>
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold ${p.categoryBadge}`}>
                          {p.categoryName}
                        </span>
                      </td>
                      <td className="p-2 text-right font-bold text-foreground">
                        {p.totalOrders}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: All Orders Table */}
      <div className="flex flex-col gap-4 border-t border-border pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-blue-600" />
            <h3 className="text-sm font-bold text-foreground">All Orders</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground">
              <span className="text-muted-foreground font-semibold">Date:</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-transparent outline-none text-xs"
              />
              <span>-</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-transparent outline-none text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground">
              <span className="text-muted-foreground font-semibold">Time:</span>
              <span className="font-mono">08:00 AM - 01:00 PM</span>
            </div>

            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Search..."
                className="w-32 rounded-md border border-border bg-muted/30 py-1.5 pl-8 pr-2 text-xs text-foreground outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Transaction Log Table */}
        <div className="rounded-md border border-border bg-card overflow-x-auto shadow-2xs">
          <table className="w-full text-left text-xs text-foreground min-w-[700px]">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-bold">
              <tr>
                <th className="p-3 w-12 text-center">#</th>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Customer Name</th>
                <th className="p-3">Order Status</th>
                <th className="p-3">Total Payment</th>
                <th className="p-3">Payment Status</th>
                <th className="p-3 text-right">Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-muted/20 transition-colors">
                  <td className="p-3 font-mono font-bold text-center text-muted-foreground">
                    {ord.orderNumber.replace("#", "")}
                  </td>
                  <td className="p-3 font-mono">
                    {ord.dateStr || "25/05/2024"} - {ord.time}
                  </td>
                  <td className="p-3 font-bold">{ord.customerName}</td>
                  <td className="p-3">
                    <span
                      className={`font-semibold ${
                        ord.status === "Cancelled" ? "text-rose-500" : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {ord.status === "Cancelled" ? "Canceled" : "Done"}
                    </span>
                  </td>
                  <td className="p-3 font-extrabold">USD {ord.total.toFixed(2)}</td>
                  <td className="p-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        ord.paymentStatus === "Unpaid" || ord.status === "Cancelled"
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      {ord.paymentStatus || "Paid"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedOrderForDetail(ord)}
                      className="font-bold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrderForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-md border border-border bg-card p-5 shadow-xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-xs font-mono font-bold text-blue-600">
                  {selectedOrderForDetail.orderNumber}
                </span>
                <h3 className="text-sm font-bold text-foreground">
                  {selectedOrderForDetail.customerName}&apos;s Order Receipt
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrderForDetail(null)}
                className="flex size-7 items-center justify-center rounded-full text-rose-500 hover:bg-rose-50"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="my-4 flex flex-col gap-3 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Location:</span>
                <span className="font-semibold text-foreground">{selectedOrderForDetail.tableNumber}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Payment Method:</span>
                <span className="font-semibold text-foreground">{selectedOrderForDetail.paymentMethod}</span>
              </div>

              <div className="border-t border-dashed border-border pt-3 flex flex-col gap-2">
                <span className="font-bold text-foreground">Ordered Items:</span>
                {selectedOrderForDetail.items.length === 0 ? (
                  <span className="text-muted-foreground italic">Standard menu items package</span>
                ) : (
                  selectedOrderForDetail.items.map((it) => (
                    <div key={it.id} className="flex justify-between text-foreground">
                      <span>{it.quantity}x {it.name}</span>
                      <span className="font-semibold">${(it.price * it.quantity).toFixed(2)}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-border pt-2 flex flex-col gap-1 text-xs">
                <div className="flex justify-between text-sm font-bold text-foreground border-t border-border pt-1">
                  <span>TOTAL:</span>
                  <span>${selectedOrderForDetail.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Button
              onClick={() => setSelectedOrderForDetail(null)}
              className="w-full bg-blue-600 text-white hover:bg-blue-700"
            >
              Close Receipt
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
