"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  Download,
  Calendar,
  Clock,
  Filter,
  Pencil,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Order, POSTable } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface ActivityViewProps {
  orders: Order[]
  tables: POSTable[]
  onUpdateOrderStatus: (orderId: string, status: Order["status"]) => void
  onUpdateTable: (tableId: string, updates: Partial<POSTable>) => void
  onAddTable: (table: Omit<POSTable, "id">) => void
}

export function ActivityView({
  orders,
  tables,
  onUpdateOrderStatus,
  onUpdateTable,
  onAddTable,
}: ActivityViewProps) {
  const [subTab, setSubTab] = useState<"queue" | "tables" | "history">("queue")
  const [sidebarSearch, setSidebarSearch] = useState("")

  // --- SubTab 1: Billing Queue state ---
  const [queueFilter, setQueueFilter] = useState<"All" | "Active" | "Closed">("All")
  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<Order | null>(null)

  // --- SubTab 2: Tables state ---
  const [selectedFloor, setSelectedFloor] = useState<"1st Floor" | "2nd Floor" | "3rd Floor">("1st Floor")
  const [editingTable, setEditingTable] = useState<POSTable | null>(null)
  const [isAddTableOpen, setIsAddTableOpen] = useState(false)
  const [newTableName, setNewTableName] = useState("")
  const [newTableCapacity, setNewTableCapacity] = useState<2 | 4 | 12>(2)

  // --- SubTab 3: Order History state ---
  const [historySearch, setHistorySearch] = useState("")
  const [startDate, setStartDate] = useState("2024-05-25")
  const [endDate, setEndDate] = useState("2024-05-29")
  const [timeFilter, setTimeFilter] = useState("all")

  // Billing Queue items
  const filteredQueueOrders = orders.filter((ord) => {
    const matchesQueue =
      queueFilter === "All"
        ? true
        : queueFilter === "Active"
        ? ord.queueStatus === "Active" || ord.status !== "Completed"
        : ord.queueStatus === "Closed" || ord.status === "Completed" || ord.status === "Cancelled"

    const matchesSearch =
      ord.customerName.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      ord.orderNumber.toLowerCase().includes(sidebarSearch.toLowerCase())

    return matchesQueue && matchesSearch
  })

  const activeQueueCount = orders.filter(
    (o) => o.queueStatus === "Active" || (o.status !== "Completed" && o.status !== "Cancelled")
  ).length

  // Tables filtering
  const floorTables = tables.filter((t) => t.floor === selectedFloor)
  const twoPersonTables = floorTables.filter((t) => t.capacity === 2)
  const fourPersonTables = floorTables.filter((t) => t.capacity === 4)
  const max12Tables = floorTables.filter((t) => t.capacity === 12)

  // Order History items
  const historyOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.customerName.toLowerCase().includes(historySearch.toLowerCase()) ||
      ord.orderNumber.toLowerCase().includes(historySearch.toLowerCase())
    return matchesSearch
  })

  // Export CSV Handler
  const handleExportCSV = () => {
    const headers = ["Order #", "Date & Time", "Customer Name", "Order Status", "Total Payment ($)", "Payment Status", "Table"]
    const rows = historyOrders.map((o) => [
      o.orderNumber,
      `${o.dateStr || "29/05/2024"} - ${o.time}`,
      `"${o.customerName}"`,
      o.status,
      o.total.toFixed(2),
      o.paymentStatus || "Paid",
      `"${o.tableNumber}"`,
    ])

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `Bakehouse_Order_History_${startDate}_to_${endDate}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)] w-full gap-5">
      {/* Sub-Sidebar Navigation Card */}
      <Card className="w-full lg:w-64 shrink-0 p-4 flex flex-col justify-between shadow-xs bg-card">
        <CardContent className="p-0 flex flex-col gap-4">
          {/* Breadcrumb Title */}
          <div className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
            <span>Activity</span>
            <span>/</span>
            <span className="text-foreground capitalize">
              {subTab === "queue" ? "Billing Queue" : subTab === "tables" ? "Tables" : "Order History"}
            </span>
          </div>

          {/* Sub-Sidebar Search */}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder="Search..."
              className="pl-9 text-xs h-9 bg-muted/30"
            />
          </div>

          {/* Sub Navigation Buttons */}
          <nav className="flex flex-col gap-2 w-full">
            <Button
              variant={subTab === "queue" ? "default" : "ghost"}
              onClick={() => setSubTab("queue")}
              className={`flex w-full items-center justify-between rounded-md px-3.5 py-3 text-xs font-bold transition-all ${
                subTab === "queue"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/30 text-foreground hover:bg-muted"
              }`}
            >
              <span>Billing Queue</span>
              {activeQueueCount > 0 && (
                <Badge
                  variant={subTab === "queue" ? "secondary" : "default"}
                  className="size-5 p-0 flex items-center justify-center rounded-full text-[10px] font-extrabold"
                >
                  {activeQueueCount}
                </Badge>
              )}
            </Button>

            <Button
              variant={subTab === "tables" ? "default" : "ghost"}
              onClick={() => setSubTab("tables")}
              className={`flex w-full items-center justify-between rounded-md px-3.5 py-3 text-xs font-bold transition-all ${
                subTab === "tables"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/30 text-foreground hover:bg-muted"
              }`}
            >
              <span>Tables</span>
            </Button>

            <Button
              variant={subTab === "history" ? "default" : "ghost"}
              onClick={() => setSubTab("history")}
              className={`flex w-full items-center justify-between rounded-md px-3.5 py-3 text-xs font-bold transition-all ${
                subTab === "history"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/30 text-foreground hover:bg-muted"
              }`}
            >
              <span>Order History</span>
            </Button>
          </nav>
        </CardContent>

        {/* Bakehouse POS Footer */}
        <div className="mt-8 border-t border-border pt-4 flex flex-col gap-1.5 text-[11px] text-muted-foreground">
          <div className="font-bold text-foreground flex items-center gap-1.5">
            <span className="text-foreground">Bakehouse</span>
            <span>•</span>
            <span>POS System</span>
          </div>
          <p className="leading-tight text-[10px]">
            The dreamy taste & magic of sweet moments in every bite from our bakery.
          </p>
          <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
            <span>© 2024, Bakehouse</span>
            <div className="flex gap-2">
              <span className="hover:underline cursor-pointer">Contacts</span>
              <span className="hover:underline cursor-pointer">Help</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Activity Content Area */}
      <Card className="flex-1 flex flex-col gap-5 p-4 sm:p-6 shadow-xs overflow-y-auto bg-card">
        <CardContent className="p-0 h-full">
          {/* SUB-VIEW 1: BILLING QUEUE */}
          {subTab === "queue" && (
            <div className="flex flex-col justify-between gap-6 h-full">
              <div className="flex flex-col gap-4">
                {/* Filter Tabs & Queue Count */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {(["All", "Active", "Closed"] as const).map((tab) => (
                      <Button
                        key={tab}
                        variant={queueFilter === tab ? "default" : "outline"}
                        size="sm"
                        onClick={() => setQueueFilter(tab)}
                        className="rounded-full text-xs font-bold"
                      >
                        {tab}
                      </Button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="px-3 py-1 text-xs font-bold">
                      {activeQueueCount} Active Queue
                    </Badge>
                  </div>
                </div>

                {/* Billing Queue List */}
                <div className="flex flex-col divide-y divide-border">
                  {filteredQueueOrders.map((ord) => (
                    <div
                      key={ord.id}
                      onClick={() => setSelectedOrderForDetail(ord)}
                      className="flex flex-wrap items-center justify-between gap-4 py-4 transition-colors hover:bg-muted/20 px-2 rounded-md cursor-pointer"
                    >
                      <div className="flex flex-col gap-0.5">
                        <h4 className="text-sm font-bold text-foreground">{ord.customerName}</h4>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>Order Number: <strong className="text-foreground">{ord.orderNumber}</strong></span>
                          <span>•</span>
                          <span>{ord.tableNumber}</span>
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {ord.dateStr || "Wed, 29 May 2024"} • {ord.time}
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-base font-extrabold text-foreground">
                          ${ord.total.toFixed(2)}
                        </span>
                        <Badge
                          variant={ord.queueStatus === "Closed" || ord.status === "Completed" ? "destructive" : "default"}
                          className="rounded-full px-3 py-1 text-xs font-bold"
                        >
                          {ord.queueStatus === "Closed" || ord.status === "Completed" ? "Closed" : "Active"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Track Order Kitchen Section */}
              <div className="border-t border-border pt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">Track Order</h3>
                  <div className="flex items-center gap-2">
                    <Search className="size-4 text-muted-foreground" />
                    <Button variant="outline" size="icon-sm" className="rounded-full size-7">
                      <ChevronLeft className="size-4" />
                    </Button>
                    <Button size="icon-sm" className="rounded-full size-7 bg-primary text-primary-foreground">
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {orders.slice(0, 4).map((ord) => (
                    <Card
                      key={ord.id}
                      className="flex flex-col justify-between p-3 shadow-none bg-muted/20 border-border"
                    >
                      <CardContent className="p-0">
                        <div className="flex items-center justify-between border-b border-border pb-2">
                          <span className="text-xs font-bold text-foreground">{ord.customerName}</span>
                          <Badge variant="outline" className="text-[10px] font-bold">
                            {ord.status}
                          </Badge>
                        </div>

                        <div className="my-2 flex flex-col gap-0.5 text-[11px] text-muted-foreground">
                          <div>{ord.tableNumber} • {ord.orderType}</div>
                          <div className="font-mono">{ord.time}</div>
                        </div>

                        <div className="border-t border-dashed border-border pt-2 flex flex-col gap-0.5 text-[11px] text-muted-foreground">
                          {ord.items.slice(0, 3).map((it) => (
                            <div key={it.id} className="truncate">
                              {it.quantity}x {it.name}
                            </div>
                          ))}
                          {ord.items.length > 3 && (
                            <button
                              onClick={() => setSelectedOrderForDetail(ord)}
                              className="text-foreground font-bold hover:underline text-[10px] text-left mt-1"
                            >
                              See More
                            </button>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-[11px]">
                          <span className="text-muted-foreground">Total Order:</span>
                          <span className="font-bold text-foreground">
                            {ord.items.reduce((s, i) => s + i.quantity, 0)} Items
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 2: TABLES FLOOR MAP */}
          {subTab === "tables" && (
            <div className="flex flex-col gap-6">
              {/* Top Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-base font-bold text-foreground">Add Table</h2>
                  <Button
                    size="icon-sm"
                    onClick={() => setIsAddTableOpen(true)}
                    className="rounded-full size-7 bg-primary text-primary-foreground hover:bg-primary/90"
                    title="Add new table"
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>

                {/* Floor Selector Pills */}
                <div className="flex items-center gap-2">
                  {(["1st Floor", "2nd Floor", "3rd Floor"] as const).map((fl) => (
                    <Button
                      key={fl}
                      variant={selectedFloor === fl ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFloor(fl)}
                      className="rounded-full text-xs font-bold"
                    >
                      {fl}
                    </Button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm" className="size-7">
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button variant="outline" size="icon-sm" className="size-7">
                    <Search className="size-3.5" />
                  </Button>
                  <Button variant="outline" size="icon-sm" className="size-7">
                    <Filter className="size-3.5" />
                  </Button>
                </div>
              </div>

              {/* 2 Persons Tables Section */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-bold text-muted-foreground">2 Persons Table</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {twoPersonTables.map((tbl) => (
                    <TableCard key={tbl.id} table={tbl} onClick={() => setEditingTable(tbl)} />
                  ))}
                </div>
              </div>

              {/* 4 Persons Tables Section */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-bold text-muted-foreground">4 Persons Table</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {fourPersonTables.map((tbl) => (
                    <TableCard key={tbl.id} table={tbl} onClick={() => setEditingTable(tbl)} />
                  ))}
                </div>
              </div>

              {/* Max 12 Persons Tables Section */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-bold text-muted-foreground">Max 12 Persons</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {max12Tables.map((tbl) => (
                    <TableCard key={tbl.id} table={tbl} onClick={() => setEditingTable(tbl)} />
                  ))}
                </div>
              </div>

              {/* Table Legend Footer */}
              <div className="mt-4 border-t border-border pt-3 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
                <span className="font-bold text-foreground">Table Status:</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-muted-foreground" />
                    Available
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-foreground">
                    <span className="size-2.5 rounded-full bg-primary" />
                    Served
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-destructive">
                    <span className="size-2.5 rounded-full bg-destructive" />
                    Reserved
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 3: ORDER HISTORY */}
          {subTab === "history" && (
            <div className="flex flex-col gap-5">
              {/* Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <Input
                    type="text"
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    placeholder="Search history..."
                    className="pl-9 text-xs h-9 bg-muted/30"
                  />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground">
                    <Calendar className="size-3.5 text-foreground" />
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

                  <Select value={timeFilter} onValueChange={(val) => val && setTimeFilter(val)}>
                    <SelectTrigger className="h-9 text-xs bg-card w-48">
                      <Clock className="size-3.5 mr-1" />
                      <SelectValue placeholder="Time filter" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">08.00 AM - 01.00 PM</SelectItem>
                      <SelectItem value="morning">Morning (08:00 - 12:00)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12:00 - 17:00)</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    onClick={handleExportCSV}
                    className="flex items-center gap-1.5 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs"
                  >
                    <span>Download</span>
                    <Download className="size-3.5" />
                  </Button>
                </div>
              </div>

              {/* History Table */}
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
                    {historyOrders.map((ord) => (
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
          )}
        </CardContent>
      </Card>

      {/* Edit Table Modal */}
      <Dialog open={!!editingTable} onOpenChange={(open) => !open && setEditingTable(null)}>
        {editingTable && (
          <DialogContent className="max-w-sm p-5 bg-card">
            <DialogHeader>
              <DialogTitle className="text-sm font-bold">Manage Table {editingTable.name}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-3 text-xs">
              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Customer Name</label>
                <Input
                  type="text"
                  value={editingTable.customerName || ""}
                  onChange={(e) =>
                    setEditingTable({ ...editingTable, customerName: e.target.value })
                  }
                  placeholder="e.g. Sharon"
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Guests Count</label>
                <Input
                  type="number"
                  min="0"
                  max={editingTable.capacity}
                  value={editingTable.guestCount}
                  onChange={(e) =>
                    setEditingTable({
                      ...editingTable,
                      guestCount: parseInt(e.target.value) || 0,
                    })
                  }
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Table Status</label>
                <Select
                  value={editingTable.status}
                  onValueChange={(val) =>
                    val &&
                    setEditingTable({
                      ...editingTable,
                      status: val as POSTable["status"],
                    })
                  }
                >
                  <SelectTrigger className="h-9 text-xs">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Served">Served</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Time</label>
                <Input
                  type="text"
                  value={editingTable.time || "09:00 AM"}
                  onChange={(e) => setEditingTable({ ...editingTable, time: e.target.value })}
                  className="text-xs"
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditingTable(null)}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  onUpdateTable(editingTable.id, editingTable)
                  setEditingTable(null)
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Save Table
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* Add New Table Modal */}
      <Dialog open={isAddTableOpen} onOpenChange={setIsAddTableOpen}>
        <DialogContent className="max-w-sm p-5 bg-card">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold">Add New Table to {selectedFloor}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 text-xs">
            <div>
              <label className="text-muted-foreground font-medium mb-1 block">Table Name</label>
              <Input
                type="text"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                placeholder="e.g. T-17"
                className="text-xs"
              />
            </div>

            <div>
              <label className="text-muted-foreground font-medium mb-1 block">Capacity</label>
              <Select
                value={newTableCapacity.toString()}
                onValueChange={(val) => val && setNewTableCapacity(parseInt(val) as 2 | 4 | 12)}
              >
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Select capacity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Persons Table</SelectItem>
                  <SelectItem value="4">4 Persons Table</SelectItem>
                  <SelectItem value="12">Max 12 Persons Table</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsAddTableOpen(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => {
                if (newTableName) {
                  onAddTable({
                    name: newTableName,
                    floor: selectedFloor,
                    capacity: newTableCapacity,
                    guestCount: 0,
                    time: "--:--",
                    status: "Available",
                  })
                  setIsAddTableOpen(false)
                  setNewTableName("")
                }
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Add Table
            </Button>
          </div>
        </DialogContent>
      </Dialog>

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
              <div className="flex justify-between text-muted-foreground">
                <span>Time:</span>
                <span className="font-mono text-foreground">{selectedOrderForDetail.time}</span>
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
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal:</span>
                  <span>${selectedOrderForDetail.subtotal.toFixed(2)}</span>
                </div>
                {selectedOrderForDetail.discount > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Discount:</span>
                    <span>-${selectedOrderForDetail.discount.toFixed(2)}</span>
                  </div>
                )}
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
    </div>
  )
}

// Table Card helper component
function TableCard({ table, onClick }: { table: POSTable; onClick: () => void }) {
  const isServed = table.status === "Served"
  const isReserved = table.status === "Reserved"

  return (
    <Card
      onClick={onClick}
      className={`flex flex-col items-center justify-between gap-1.5 p-3 text-center transition-all cursor-pointer shadow-none ${
        isServed
          ? "border-primary bg-primary/10"
          : isReserved
          ? "border-destructive/40 bg-destructive/10"
          : "border-border bg-muted/20 hover:border-primary/50"
      }`}
    >
      <CardContent className="p-0 flex flex-col items-center justify-between w-full h-full gap-1.5">
        {/* Table Badge Pill */}
        <Badge
          variant={isServed ? "default" : isReserved ? "destructive" : "outline"}
          className="px-3 py-1 text-xs font-bold"
        >
          {table.name}
        </Badge>

        {/* Guest / Customer Info */}
        <div className="flex flex-col my-1">
          {isServed ? (
            <span className="text-xs font-bold text-foreground truncate max-w-[100px]">
              {table.customerName}: {table.guestCount} Guests
            </span>
          ) : isReserved ? (
            <span className="text-xs font-bold text-destructive truncate max-w-[100px]">
              {table.customerName}: {table.guestCount} Guests
            </span>
          ) : (
            <span className="text-xs font-medium text-muted-foreground">0 Guest</span>
          )}
        </div>

        {/* Time */}
        <span className="text-[10px] font-mono text-muted-foreground">{table.time || "--:--"}</span>
      </CardContent>
    </Card>
  )
}
