"use client"

import { Search, Plus, ShoppingBag } from "lucide-react"
import { Product } from "@/lib/db"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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
        <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search something sweet on your mind..."
          className="pl-10 pr-12 text-sm bg-card"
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
        <Card className="flex flex-col items-center justify-center py-12 text-center bg-card">
          <CardContent className="flex flex-col items-center p-0">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingBag className="size-6" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-foreground">No menu items found</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Try searching for something else or select another category.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((prod) => (
            <Card
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className="group relative flex flex-col justify-between overflow-hidden border-border bg-card p-3 transition-all hover:border-primary/50 cursor-pointer shadow-xs"
            >
              <CardContent className="p-0 flex flex-col justify-between h-full">
                {/* Product Thumbnail */}
                <div className="relative mb-3 aspect-4/3 w-full overflow-hidden rounded-md bg-muted">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      ;(e.target as HTMLElement).style.display = "none"
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary">
                    {prod.name}
                  </h4>

                  <div className="flex items-center justify-between gap-2 mt-1">
                    <Badge variant="secondary" className="text-[10px] font-semibold">
                      {prod.categoryName}
                    </Badge>
                    <span className="text-sm font-bold text-foreground">
                      ${prod.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Quick Add Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onQuickAdd(prod)
                  }}
                  className="mt-3 w-full gap-1 text-xs font-medium hover:bg-primary hover:text-primary-foreground"
                >
                  <Plus className="size-3.5" />
                  <span>Add to Cart</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
