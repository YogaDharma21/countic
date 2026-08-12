import Link from "next/link"
import { ShoppingBag, ArrowLeft, Utensils } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-full max-w-md flex flex-col items-center gap-5 rounded-md border border-border bg-card p-8 shadow-xl">
        {/* Graphic Icon */}
        <div className="relative flex size-20 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          <Utensils className="size-10" />
          <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-rose-500 text-xs font-black text-white">
            404
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-foreground">Page Not Found</h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Oops! The cashier page or item route you are looking for doesn&apos;t exist or has been moved to another station.
          </p>
        </div>

        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Return to POS Cashier</span>
        </Link>
      </div>
    </div>
  )
}
