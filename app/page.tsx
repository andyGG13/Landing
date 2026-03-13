import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ResultSection } from "@/components/result-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { ComparisonSection } from "@/components/comparison-section"
import { ProcessSection } from "@/components/process-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { AboutSection } from "@/components/about-section"
import { FinalCTASection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"
import { MobileBar } from "@/components/mobile-bar"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ClientLayout } from "./client-layout"

export default function Home() {
  return (
    <ClientLayout>
      <main>
        <Navigation />
        <HeroSection />
        <ResultSection />
        <ProblemSection />
        <SolutionSection />
        <ComparisonSection />
        <ProcessSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <AboutSection />
        <FinalCTASection />
        <Footer />
        <MobileBar />
        <WhatsAppButton />
      </main>
    </ClientLayout>
  )
}
