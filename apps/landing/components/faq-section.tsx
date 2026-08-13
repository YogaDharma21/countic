"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: "What hardware is compatible with Countic POS?",
    answer: "Countic POS runs in any modern web browser or as a native app on Windows, macOS, iPadOS, Android, and Linux. It supports standard ESC/POS thermal receipt printers, USB/Bluetooth barcode scanners, and cash drawers."
  },
  {
    question: "How does the Offline-First mode work during internet outages?",
    answer: "When your internet connection drops, Countic automatically buffers all order transactions and stock updates locally using IndexedDB. As soon as your connection recovers, all offline orders are securely synced to the server without double-charging or losing data."
  },
  {
    question: "Can I sync kitchen display monitors (KDS) with counter terminals?",
    answer: "Yes! Countic includes built-in WebSocket real-time synchronization. Orders entered at the counter appear on kitchen display screens in under 12 milliseconds, allowing prep staff to track item readiness and notify cashiers when orders are ready for pickup."
  },
  {
    question: "Are there any hidden transaction fees or commissions?",
    answer: "Zero. Countic does not take any percentage or commission from your sales. You pay a flat monthly subscription fee per terminal or venue, regardless of how much revenue you process."
  },
  {
    question: "How difficult is it to migrate my product catalog from legacy POS software?",
    answer: "Migration takes minutes. You can import your entire product catalog, pricing tiers, modifier groups, and inventory stock levels directly via CSV or Excel file import."
  }
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(prev => prev === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 md:py-24 border-b border-border bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="font-mono text-xs uppercase tracking-widest mb-3 border-foreground/20 text-foreground">
            Frequently Asked Questions
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Everything You Need to Know
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Clear answers about POS setup, hardware support, offline operation, and pricing.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="rounded-xl border border-border bg-card overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-mono text-sm sm:text-base font-bold text-foreground cursor-pointer hover:bg-muted/30 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180 text-foreground" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
