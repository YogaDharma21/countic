"use client"

import {
  ShoppingBag,
  TrendingUp,
  BarChart3,
  Package,
  Users,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { CashierProfile } from "@/lib/db"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"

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
  const NAV_ITEMS = [
    { id: "pos", label: "Point of Sales", icon: <ShoppingBag className="size-4" /> },
    { id: "activity", label: "Activity", icon: <TrendingUp className="size-4" /> },
    { id: "report", label: "Report", icon: <BarChart3 className="size-4" /> },
    { id: "inventory", label: "Inventory", icon: <Package className="size-4" /> },
    { id: "teams", label: "Teams", icon: <Users className="size-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="size-4" /> },
  ] as const

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="left" className="w-72 p-5 flex flex-col justify-between bg-card border-r border-border">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation Menu</SheetTitle>
          <SheetDescription>Main application section navigation</SheetDescription>
        </SheetHeader>

        {/* Top Section: User Profile & Nav */}
        <div className="flex flex-col gap-6 pt-2">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <img
              src={cashier.avatarUrl}
              alt={cashier.name}
              className="size-10 rounded-full object-cover ring-2 ring-border"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-foreground">{cashier.name}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">{cashier.role}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  onClick={() => {
                    onSelectTab(item.id)
                    onClose()
                  }}
                  className={`flex w-full items-center justify-start gap-3 px-3.5 py-2.5 text-xs font-semibold ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Button>
              )
            })}
          </nav>
        </div>

        {/* Bottom Section: Log Out */}
        <div className="border-t border-border pt-4">
          <Button
            variant="outline"
            onClick={onLogout}
            className="flex w-full items-center justify-between p-3 text-xs font-bold text-foreground hover:bg-destructive/10 hover:text-destructive border-border"
          >
            <span>Log Out</span>
            <div className="flex size-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
              <LogOut className="size-3" />
            </div>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
