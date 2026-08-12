"use client"

import { Utensils, Wheat, Cake, Cookie, Croissant, Sandwich } from "lucide-react"
import { Category } from "@/lib/db"
import { Button } from "@/components/ui/button"

interface CategorySelectorProps {
  categories: Category[]
  selectedCategoryId: string
  onSelectCategory: (id: string) => void
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Utensils: <Utensils className="size-4" />,
  Wheat: <Wheat className="size-4" />,
  Cake: <Cake className="size-4" />,
  Cookie: <Cookie className="size-4" />,
  Croissant: <Croissant className="size-4" />,
  Sandwich: <Sandwich className="size-4" />,
}

export function CategorySelector({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategorySelectorProps) {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-3 min-w-max">
        {categories.map((cat) => {
          const isSelected = selectedCategoryId === cat.id
          return (
            <Button
              key={cat.id}
              variant={isSelected ? "default" : "outline"}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex h-auto min-w-[120px] flex-col items-start gap-2 p-3 text-left transition-all ${
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              <div
                className={`flex size-8 items-center justify-center rounded-md ${
                  isSelected
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {CATEGORY_ICONS[cat.iconName] || <Utensils className="size-4" />}
              </div>
              <div>
                <div className="text-xs font-semibold leading-tight">{cat.name}</div>
                <div className={`text-[11px] ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {cat.count} Items
                </div>
              </div>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
