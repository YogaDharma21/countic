"use client"

import { useState } from "react"
import {
  Download,
  Calendar,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
  Users,
  DollarSign,
} from "lucide-react"
import { Order } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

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
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&auto=format&fit=crop&q=80",
      totalOrders: "183 Times",
    },
    {
      id: "fav-2",
      name: "Beef Crowich",
      categoryName: "Sandwich",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&auto=format&fit=crop&q=80",
      totalOrders: "160 Times",
    },
    {
      id: "fav-3",
      name: "Sliced Blackforest",
      categoryName: "Cake",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&auto=format&fit=crop&q=80",
      totalOrders: "125 Times",
    },
    {
      id: "fav-4",
      name: "Solo Floss Bread",
      categoryName: "Bread",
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
    <Card className="flex flex-col gap-6 p-4 sm:p-6 bg-card border-border shadow-xs">
      <CardContent className="p-0 flex flex-col gap-6">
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
              className="flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90 shadow-xs"
            >
              <span>Download</span>
              <Download className="size-3.5" />
            </Button>

            {/* Date Period Dropdown using shadcn Select */}
            <Select
              value={datePeriod}
              onValueChange={(val) => setDatePeriod(val as typeof datePeriod)}
            >
              <SelectTrigger className="h-9 text-xs bg-card w-36">
                <Calendar className="size-3.5 mr-1" />
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Weekly">Weekly</SelectItem>
                <SelectItem value="Daily">Daily</SelectItem>
                <SelectItem value="Yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>

            {/* Show Graph Toggle */}
            <div className="flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs">
              <span className="font-bold text-foreground">Show Graph</span>
              <button
                onClick={() => setShowGraph(!showGraph)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  showGraph ? "bg-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-4 transform rounded-full bg-background shadow-md ring-0 transition duration-200 ease-in-out ${
                    showGraph ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Top 4 KPI Metrics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Total Sales Amount */}
          <Card className="flex flex-col justify-between p-4 shadow-none bg-card border-border">
            <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between text-muted-foreground text-xs">
              <CardTitle className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <DollarSign className="size-3" />
                </span>
                Total Sales Amount
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-2xl font-black text-foreground">12,650.00</span>
                <span className="text-xs font-bold text-muted-foreground">USD</span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-border pt-2">
                <Badge variant="outline" className="text-[11px] font-bold">
                  + USD 1,543.30
                </Badge>
                <span className="flex items-center text-xs font-bold text-foreground">
                  12.2 % <ArrowUpRight className="size-3.5 ml-0.5" />
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Total Product Sales */}
          <Card className="flex flex-col justify-between p-4 shadow-none bg-card border-border">
            <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between text-muted-foreground text-xs">
              <CardTitle className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <ShoppingBag className="size-3" />
                </span>
                Total Product Sales
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-2xl font-black text-foreground">1,250</span>
                <span className="text-xs font-bold text-muted-foreground">Items</span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-border pt-2">
                <Badge variant="outline" className="text-[11px] font-bold">
                  + 125 Items
                </Badge>
                <span className="flex items-center text-xs font-bold text-foreground">
                  10 % <ArrowUpRight className="size-3.5 ml-0.5" />
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Total Customers */}
          <Card className="flex flex-col justify-between p-4 shadow-none bg-card border-border">
            <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between text-muted-foreground text-xs">
              <CardTitle className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Users className="size-3" />
                </span>
                Total Customers
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-2xl font-black text-foreground">400</span>
                <span className="text-xs font-bold text-muted-foreground">Persons</span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-border pt-2">
                <Badge variant="destructive" className="text-[11px] font-bold">
                  - 5 Persons
                </Badge>
                <span className="flex items-center text-xs font-bold text-destructive">
                  0.02 % <ArrowDownRight className="size-3.5 ml-0.5" />
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Card 4: Net Profit */}
          <Card className="flex flex-col justify-between p-4 shadow-none bg-card border-border">
            <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between text-muted-foreground text-xs">
              <CardTitle className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <DollarSign className="size-3" />
                </span>
                Net Profit
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-2xl font-black text-foreground">12,650.00</span>
                <span className="text-xs font-bold text-muted-foreground">USD</span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-border pt-2">
                <Badge variant="outline" className="text-[11px] font-bold">
                  + USD 3,792
                </Badge>
                <span className="flex items-center text-xs font-bold text-foreground">
                  0.3 % <ArrowUpRight className="size-3.5 ml-0.5" />
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Section: Report Graph & Favorite Product */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Report Graph (7 cols) */}
          {showGraph && (
            <Card className="lg:col-span-7 flex flex-col justify-between p-4 shadow-none bg-card border-border">
              <CardContent className="p-0 flex flex-col justify-between h-full">
                {/* Graph Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary" />
                    <h3 className="text-sm font-bold text-foreground">Report Graph</h3>
                  </div>

                  <Select value={graphMetric} onValueChange={(val) => val && setGraphMetric(val)}>
                    <SelectTrigger className="h-8 text-xs bg-muted/30 w-44">
                      <SelectValue placeholder="Metric" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Total Sales Amount">Total Sales Amount</SelectItem>
                      <SelectItem value="Total Product Sales">Total Product Sales</SelectItem>
                      <SelectItem value="Total Customers">Total Customers</SelectItem>
                      <SelectItem value="Net Profit">Net Profit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* SVG Bezier Area Chart */}
                <div className="relative w-full h-48 my-2">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="themeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="30" x2="500" y2="30" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                    <line x1="0" y1="75" x2="500" y2="75" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                    <line x1="0" y1="120" x2="500" y2="120" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />

                    <path
                      d="M 0,75 Q 35,70 70,40 T 140,25 T 210,65 T 280,45 T 350,80 T 420,50 T 500,90 L 500,150 L 0,150 Z"
                      className="text-primary"
                      fill="url(#themeGradient)"
                    />

                    <path
                      d="M 0,75 Q 35,70 70,40 T 140,25 T 210,65 T 280,45 T 350,80 T 420,50 T 500,90"
                      fill="none"
                      className="stroke-primary"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    <circle cx="500" cy="90" r="4" className="fill-primary" />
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
              </CardContent>
            </Card>
          )}

          {/* Right Column: Favorite Product */}
          <Card className={`${showGraph ? "lg:col-span-5" : "lg:col-span-12"} flex flex-col justify-between p-4 shadow-none bg-card border-border`}>
            <CardContent className="p-0">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary" />
                  <h3 className="text-sm font-bold text-foreground">Favorite Product</h3>
                </div>

                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <Input
                    type="text"
                    value={favoriteSearch}
                    onChange={(e) => setFavoriteSearch(e.target.value)}
                    placeholder="Search..."
                    className="w-28 h-8 text-xs pl-8 bg-muted/30 focus:w-36 transition-all"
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
                            className="size-8 rounded-md object-cover bg-muted mx-auto"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <div className="font-bold text-foreground">{p.name}</div>
                          <Badge variant="secondary" className="text-[9px] font-bold">
                            {p.categoryName}
                          </Badge>
                        </td>
                        <td className="p-2 text-right font-bold text-foreground">
                          {p.totalOrders}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section: All Orders Table */}
        <div className="flex flex-col gap-4 border-t border-border pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" />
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
                <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <Input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search..."
                  className="w-32 h-8 text-xs pl-8 bg-muted/30"
                />
              </div>
            </div>
          </div>

          {/* Transaction Log Table */}
          <Card className="overflow-x-auto shadow-none border-border">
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
                          ord.status === "Cancelled" ? "text-destructive" : "text-foreground"
                        }`}
                      >
                        {ord.status === "Cancelled" ? "Canceled" : "Done"}
                      </span>
                    </td>
                    <td className="p-3 font-extrabold">USD {ord.total.toFixed(2)}</td>
                    <td className="p-3">
                      <Badge
                        variant={ord.paymentStatus === "Unpaid" || ord.status === "Cancelled" ? "destructive" : "outline"}
                        className="text-[10px] font-bold"
                      >
                        {ord.paymentStatus || "Paid"}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button
                        variant="link"
                        size="sm"
                        onClick={() => setSelectedOrderForDetail(ord)}
                        className="h-auto p-0 font-bold text-foreground hover:text-primary"
                      >
                        Detail
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Order Detail Modal */}
        <Dialog open={!!selectedOrderForDetail} onOpenChange={(open) => !open && setSelectedOrderForDetail(null)}>
          {selectedOrderForDetail && (
            <DialogContent className="max-w-md p-5 bg-card">
              <DialogHeader className="pb-2 border-b border-border">
                <span className="text-xs font-mono font-bold text-foreground">
                  {selectedOrderForDetail.orderNumber}
                </span>
                <DialogTitle className="text-sm font-bold">
                  {selectedOrderForDetail.customerName}&apos;s Order Receipt
                </DialogTitle>
              </DialogHeader>

              <div className="my-2 flex flex-col gap-3 text-xs">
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
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Close Receipt
              </Button>
            </DialogContent>
          )}
        </Dialog>
      </CardContent>
    </Card>
  )
}
