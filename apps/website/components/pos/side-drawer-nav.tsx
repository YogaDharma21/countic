"use client"

import {
  ShoppingBag,
  TrendingUp,
  BarChart3,
  Package,
  Users,
  Settings,
  LogOut,
  X,
  ChevronDown,
} from "lucide-react"
import { CashierProfile } from "@/lib/db"

interface SideDrawerNavProps {
  isOpen: boolean
  cashier: CashierProfile
  activeTab: "pos" | "activity" | "report" | "inventory" | "teams" | "settings"
  onSelectTab: (tab: "pos" | "activity" | "report" | "inventory" | "teams" | "settings") => void
  onClose: () => void
  onLogout: () => void
}

export function SideDrawerNav({
  isOpen,
  cashier,
  activeTab,
  onSelectTab,
  onClose,
  onLogout,
}: SideDrawerNavProps) {
  if (!isOpen) return null

  const NAV_ITEMS = [
    { id: "pos", label: "Point of Sales", icon: <ShoppingBag className="size-4" /> },
    { id: "activity", label: "Activity", icon: <TrendingUp className="size-4" /> },
    { id: "report", label: "Report", icon: <BarChart3 className="size-4" /> },
    { id: "inventory", label: "Inventory", icon: <Package className="size-4" /> },
    { id: "teams", label: "Teams", icon: <Users className="size-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="size-4" /> },
  ] as const

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      {/* Drawer Content */}
      <aside className="relative z-10 flex w-72 flex-col justify-between border-r border-border bg-card p-5 shadow-2xl animate-in slide-in-from-left duration-200">
        {/* Top Section: User Profile & Close */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={cashier.avatarUrl}
                alt={cashier.name}
                className="size-10 rounded-full object-cover ring-2 ring-blue-500/20"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-foreground">{cashier.name}</span>
                  <ChevronDown className="size-3.5 text-muted-foreground" />
                </div>
                <span className="text-xs text-muted-foreground">{cashier.role}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex size-7 items-center justify-center rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id)
                    onClose()
                  }}
                  className={`flex items-center gap-3 rounded-md px-3.5 py-2.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Bottom Section: Log Out */}
        <div className="border-t border-border pt-4">
          <button
            onClick={onLogout}
            className="flex w-full items-center justify-between rounded-md bg-muted/40 p-3 text-xs font-bold text-foreground hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 transition-colors"
          >
            <span>Log Out</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-rose-500 text-white">
              <LogOut className="size-3.5" />
            </div>
          </button>
        </div>
      </aside>
    </div>
  )
}
