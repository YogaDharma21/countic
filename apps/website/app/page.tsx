"use client"

import { usePosStore } from "@/hooks/use-pos-store"
import { POSHeader } from "@/components/pos/pos-header"
import { CategorySelector } from "@/components/pos/category-selector"
import { ProductGrid } from "@/components/pos/product-grid"
import { ProductDetailModal } from "@/components/pos/product-detail-modal"
import { OrderCartPanel } from "@/components/pos/order-cart-panel"
import { TrackOrderBar } from "@/components/pos/track-order-bar"
import { SideDrawerNav } from "@/components/pos/side-drawer-nav"
import { PromoModal } from "@/components/pos/promo-modal"
import { PaymentModal } from "@/components/pos/payment-modal"
import { ActivityView } from "@/components/pos/activity-view"
import { InventoryView } from "@/components/pos/inventory-view"
import { ReportsView } from "@/components/pos/reports-view"

export default function POSPage() {
  const store = usePosStore()

  const cartItemCount = store.cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Top POS Header */}
      <POSHeader
        onToggleSideNav={() => store.setIsSideNavOpen(true)}
        onOpenMobileCart={() => store.setIsMobileCartOpen(true)}
        cartItemCount={cartItemCount}
        showCartButton={store.activeTab === "pos"}
      />

      {/* Main Body */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Left / Main Interactive Area */}
        <div
          className={`flex-1 flex flex-col justify-between p-4 sm:p-6 overflow-y-auto ${
            store.activeTab === "pos" && cartItemCount > 0 ? "pb-28 lg:pb-6" : ""
          }`}
        >
          {store.activeTab === "pos" && (
            <div className="flex flex-col gap-5">
              {/* Category Pills Bar */}
              <CategorySelector
                categories={store.categories}
                selectedCategoryId={store.selectedCategory}
                onSelectCategory={store.setSelectedCategory}
              />

              {/* Product Grid & Search */}
              <ProductGrid
                products={store.filteredProducts}
                searchQuery={store.searchQuery}
                onSearchChange={store.setSearchQuery}
                onSelectProduct={store.openProductDetail}
                onQuickAdd={(prod) => store.addToCart(prod, 1)}
              />
            </div>
          )}

          {store.activeTab === "activity" && (
            <ActivityView
              orders={store.orders}
              tables={store.tables}
              onUpdateOrderStatus={store.updateOrderStatus}
              onUpdateTable={store.updateTable}
              onAddTable={store.addTable}
            />
          )}

          {store.activeTab === "inventory" && <InventoryView products={store.products} />}

          {store.activeTab === "report" && <ReportsView orders={store.orders} />}

          {(store.activeTab === "teams" || store.activeTab === "settings") && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <h2 className="text-lg font-bold capitalize text-foreground">{store.activeTab} Dashboard</h2>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                System operational. Manage cashier staff permissions, printers, and store settings here.
              </p>
              <button
                onClick={store.resetAllData}
                className="mt-4 rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                Reset Database to Defaults
              </button>
            </div>
          )}

          {/* Bottom Track Order Bar (Visible on POS Tab) */}
          {store.activeTab === "pos" && (
            <div className="mt-6 lg:sticky lg:bottom-0 z-20">
              <TrackOrderBar
                orders={store.activeOrders}
                onUpdateStatus={store.updateOrderStatus}
              />
            </div>
          )}
        </div>

        {/* Right Desktop Order Summary & Cart Panel (Only visible on POS tab) */}
        {store.activeTab === "pos" && (
          <div className="hidden lg:block w-96 shrink-0 h-[calc(100vh-60px)] sticky top-[60px]">
            <OrderCartPanel
              items={store.cart.items}
              customerName={store.cart.customerName}
              orderNumber={store.cart.orderNumber}
              tableNumber={store.cart.tableNumber}
              orderType={store.cart.orderType}
              subtotal={store.subtotal}
              tax={store.tax}
              discount={store.cart.discount || 0}
              total={store.total}
              promoCode={store.cart.promoCode}
              selectedPaymentMethod={store.selectedPaymentMethod}
              onUpdateQuantity={store.updateCartItemQuantity}
              onUpdateNotes={store.updateCartItemNotes}
              onRemoveItem={store.removeCartItem}
              onUpdateCartDetails={store.updateCartDetails}
              onOpenPromoModal={() => store.setIsPromoModalOpen(true)}
              onRemovePromo={store.removePromoCode}
              onOpenPaymentModal={() => store.setIsPaymentModalOpen(true)}
              onPlaceOrder={() => {
                const ord = store.placeOrder()
                if (ord) {
                  alert(`Order ${ord.orderNumber} for ${ord.customerName} placed successfully!`)
                }
              }}
            />
          </div>
        )}
      </main>

      {/* Mobile Floating View Cart Bar (Only visible on POS tab) */}
      {store.activeTab === "pos" && cartItemCount > 0 && !store.isMobileCartOpen && (
        <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
          <button
            onClick={() => store.setIsMobileCartOpen(true)}
            className="flex w-full items-center justify-between rounded-md bg-primary text-primary-foreground px-4 py-3.5 shadow-xl hover:bg-primary/90 transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-2">
              <div suppressHydrationWarning className="flex size-7 items-center justify-center rounded-full bg-primary-foreground/20 font-bold text-xs">
                {cartItemCount}
              </div>
              <span className="text-sm font-bold">View Current Order</span>
            </div>
            <span suppressHydrationWarning className="text-base font-extrabold">${store.total.toFixed(2)}</span>
          </button>
        </div>
      )}

      {/* Mobile Cart Drawer Overlay */}
      {store.isMobileCartOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-card flex flex-col animate-in slide-in-from-bottom duration-200">
          <OrderCartPanel
            items={store.cart.items}
            customerName={store.cart.customerName}
            orderNumber={store.cart.orderNumber}
            tableNumber={store.cart.tableNumber}
            orderType={store.cart.orderType}
            subtotal={store.subtotal}
            tax={store.tax}
            discount={store.cart.discount || 0}
            total={store.total}
            promoCode={store.cart.promoCode}
            selectedPaymentMethod={store.selectedPaymentMethod}
            onUpdateQuantity={store.updateCartItemQuantity}
            onUpdateNotes={store.updateCartItemNotes}
            onRemoveItem={store.removeCartItem}
            onUpdateCartDetails={store.updateCartDetails}
            onOpenPromoModal={() => store.setIsPromoModalOpen(true)}
            onRemovePromo={store.removePromoCode}
            onOpenPaymentModal={() => store.setIsPaymentModalOpen(true)}
            onPlaceOrder={() => {
              const ord = store.placeOrder()
              if (ord) {
                store.setIsMobileCartOpen(false)
                alert(`Order ${ord.orderNumber} placed successfully!`)
              }
            }}
            onCloseMobileCart={() => store.setIsMobileCartOpen(false)}
          />
        </div>
      )}

      {/* Side Drawer Navigation */}
      <SideDrawerNav
        isOpen={store.isSideNavOpen}
        cashier={store.cashier}
        activeTab={store.activeTab}
        onSelectTab={store.setActiveTab}
        onClose={() => store.setIsSideNavOpen(false)}
        onLogout={() => {
          store.setIsSideNavOpen(false)
          alert("Logged out successfully.")
        }}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        isOpen={store.isDetailModalOpen}
        product={store.selectedProduct}
        onClose={() => store.setIsDetailModalOpen(false)}
        onAddToCart={store.addToCart}
      />

      {/* Promo Code Modal */}
      <PromoModal
        isOpen={store.isPromoModalOpen}
        onClose={() => store.setIsPromoModalOpen(false)}
        onApplyPromo={store.applyPromoCode}
        currentPromoCode={store.cart.promoCode}
      />

      {/* Payment Method Modal */}
      <PaymentModal
        isOpen={store.isPaymentModalOpen}
        selectedMethod={store.selectedPaymentMethod}
        totalAmount={store.total}
        onClose={() => store.setIsPaymentModalOpen(false)}
        onSelectMethod={store.setSelectedPaymentMethod}
        onConfirmPayment={() => {
          const ord = store.placeOrder()
          if (ord) {
            alert(`Payment completed via ${ord.paymentMethod}! Order ${ord.orderNumber} sent to kitchen.`)
          }
        }}
      />
    </div>
  )
}
