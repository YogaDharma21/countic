"use client"

import { Utensils, Wheat, Cake, Cookie, Croissant, Sandwich } from "lucide-react"
import { Category } from "@/lib/db"

interface CategorySelectorProps {
  categories: Category[]
  selectedCategoryId: string
  onSelectCategory: (id: string) => void
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Utensils: <Utensils className="size-5" />,
  Wheat: <Wheat className="size-5" />,
  Cake: <Cake className="size-5" />,
  Cookie: <Cookie className="size-5" />,
  Croissant: <Croissant className="size-5" />,
  Sandwich: <Sandwich className="size-5" />,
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
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex min-w-[120px] flex-col items-start gap-1.5 rounded-md border p-3 text-left transition-all ${
                isSelected
                  ? "border-blue-600 bg-blue-50/80 text-blue-700 shadow-xs dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300"
                  : "border-border bg-card text-foreground hover:border-slate-300 hover:bg-muted/50 dark:hover:border-slate-700"
              }`}
            >
              <div
                className={`flex size-8 items-center justify-center rounded-md ${
                  isSelected
                    ? "bg-blue-600 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {CATEGORY_ICONS[cat.iconName] || <Utensils className="size-4" />}
              </div>
              <div>
                <div className="text-xs font-semibold leading-tight">{cat.name}</div>
                <div className="text-[11px] text-muted-foreground">{cat.count} Items</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
