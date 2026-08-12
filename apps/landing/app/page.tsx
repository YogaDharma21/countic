import { LandingHeader } from "@/components/landing-header"
import { HeroSection } from "@/components/hero-section"
import { PosPreviewTabs } from "@/components/pos-preview-tabs"
import { FeaturesGrid } from "@/components/features-grid"
import { PricingSection } from "@/components/pricing-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-foreground selection:text-background">
      {/* Top Header */}
      <LandingHeader />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        <HeroSection />
        <PosPreviewTabs />
        <FeaturesGrid />
        <PricingSection />
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
