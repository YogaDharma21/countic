"use client"

import { useState } from "react"
import { Package, Plus, Trash2 } from "lucide-react"
import { Product, posDb } from "@/lib/db"
import { Button } from "@/components/ui/button"

interface InventoryViewProps {
  products: Product[]
}

export function InventoryView({ products }: InventoryViewProps) {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [name, setName] = useState("")
  const [categoryName, setCategoryName] = useState("Bread")
  const [price, setPrice] = useState("4.50")
  const [description, setDescription] = useState("")

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !price) return

    let catId = "breads"
    let badgeColor = "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"

    if (categoryName === "Pastry") {
      catId = "pastries"
      badgeColor = "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300"
    } else if (categoryName === "Cake") {
      catId = "cakes"
      badgeColor = "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
    } else if (categoryName === "Donut") {
      catId = "donuts"
      badgeColor = "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300"
    } else if (categoryName === "Sandwich") {
      catId = "sandwich"
      badgeColor = "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
    }

    posDb.addProduct({
      name,
      categoryId: catId,
      categoryName,
      price: parseFloat(price) || 0,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=80",
      description: description || "Freshly baked delicious product.",
      badgeColor,
    })

    setName("")
    setDescription("")
    setIsAddOpen(false)
  }

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Inventory & Product Catalog</h1>
          <p className="text-xs text-muted-foreground">
            Manage bakery menu items, prices, and available stocks.
          </p>
        </div>

        <Button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-1.5 rounded-md bg-blue-600 font-semibold text-white hover:bg-blue-700 shadow-xs"
        >
          <Plus className="size-4" />
          <span>Add New Product</span>
        </Button>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden shadow-xs">
        <table className="w-full text-left text-xs text-foreground">
          <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase font-bold">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-muted/20">
                <td className="p-3 flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="size-10 rounded-md object-cover bg-slate-100" />
                  <div>
                    <div className="font-bold text-foreground">{p.name}</div>
                    <div className="text-[11px] text-muted-foreground line-clamp-1">{p.description}</div>
                  </div>
                </td>
                <td className="p-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${p.badgeColor}`}>
                    {p.categoryName}
                  </span>
                </td>
                <td className="p-3 font-bold">${p.price.toFixed(2)}</td>
                <td className="p-3">
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    In Stock
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={handleAddProduct} className="w-full max-w-md rounded-md border border-border bg-card p-5 shadow-xl">
            <h3 className="text-sm font-bold text-foreground mb-3">Add New Bakery Product</h3>
            <div className="flex flex-col gap-3 text-xs">
              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Product Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vanilla Bean Muffin"
                  className="w-full rounded-md border border-border bg-muted/40 p-2 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Category</label>
                <select
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full rounded-md border border-border bg-muted/40 p-2 outline-none focus:border-blue-600"
                >
                  <option value="Bread">Bread</option>
                  <option value="Pastry">Pastry</option>
                  <option value="Cake">Cake</option>
                  <option value="Donut">Donut</option>
                  <option value="Sandwich">Sandwich</option>
                </select>
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-md border border-border bg-muted/40 p-2 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-medium mb-1 block">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description..."
                  rows={2}
                  className="w-full rounded-md border border-border bg-muted/40 p-2 outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                Save Product
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
