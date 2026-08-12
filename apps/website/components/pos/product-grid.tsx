"use client"

import { Search, Plus, ShoppingBag } from "lucide-react"
import { Product } from "@/lib/db"

interface ProductGridProps {
  products: Product[]
  searchQuery: string
  onSearchChange: (query: string) => void
  onSelectProduct: (product: Product) => void
  onQuickAdd: (product: Product) => void
}

export function ProductGrid({
  products,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  onQuickAdd,
}: ProductGridProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Search Input */}
      <div className="relative w-full">
        <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search something sweet on your mind..."
          className="w-full rounded-md border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:bg-card"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        )}
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ShoppingBag className="size-6" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-foreground">No menu items found</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Try searching for something else or select another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((prod) => (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-border bg-card p-3 shadow-xs transition-all hover:border-blue-400 hover:shadow-md cursor-pointer"
            >
              {/* Product Thumbnail */}
              <div className="relative mb-3 aspect-4/3 w-full overflow-hidden rounded-md bg-slate-50 dark:bg-slate-900">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback graphic if image fails to load
                    ;(e.target as HTMLElement).style.display = "none"
                  }}
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-1.5">
                <h4 className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-blue-600">
                  {prod.name}
                </h4>

                <div className="flex items-center justify-between gap-2 mt-1">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${prod.badgeColor}`}
                  >
                    {prod.categoryName}
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    ${prod.price.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Quick Add Hover Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onQuickAdd(prod)
                }}
                className="mt-3 flex w-full items-center justify-center gap-1 rounded-md border border-slate-200 bg-slate-50 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-blue-600 hover:text-white hover:border-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <Plus className="size-3.5" />
                <span>Add to Cart</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
