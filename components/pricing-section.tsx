"use client"

import { useEffect, useRef } from "react"
import { Check } from "lucide-react"

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-animate").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("visible")
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const basicFeatures = [
    "Design mit Fokus auf Anrufe und Anfragen",
    "Ihre Telefonnummer immer sichtbar",
    "Mobil optimiert",
    "Google Maps eingebunden",
    "Fertig in 7 Tagen",
    "Kostenlose Demo vorab"
  ]

  const plusFeatures = [
    ...basicFeatures,
    "Hosting inklusive",
    "Monatliche Updates",
    "Kleine Änderungen inklusive",
    "Technischer Support"
  ]

  return (
    <section 
      id="pricing"
      ref={sectionRef}
      className="bg-gray-light py-24 md:py-40 relative overflow-hidden texture-pattern -mt-px"
    >
      {/* Animated background glow effects */}
      <div className="absolute top-0 -left-32 w-full h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in"></div>
      <div className="absolute bottom-20 -right-32 w-full h-96 bg-electric-blue/8 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            TRANSPARENTE PREISE
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Keine versteckten Kosten. Kein Kleingedrucktes.
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {/* Basic Plan */}
          <div className="scroll-animate group relative opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            {/* Glow effect */}
            <div className="absolute -inset-6 bg-gradient-to-br from-electric-blue/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            <div className="bg-white rounded-2xl p-8 border border-border card-lift hover:border-electric-blue/30 transition-all duration-500">
              <h3 className="font-serif text-xl font-bold text-navy mb-2">
                ONE PAGER
              </h3>
              <div className="mb-6">
                <span className="font-serif text-4xl md:text-5xl font-bold text-navy">599€</span>
                <span className="text-muted-foreground ml-2">einmalig</span>
              </div>
              <ul className="space-y-3 mb-8">
                {basicFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 opacity-0 animate-fade-in" style={{ animationDelay: `${500 + index * 50}ms` }}>
                    <Check className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                    <span className="text-navy">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="block w-full text-center border-2 border-navy text-navy font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:bg-navy hover:text-white hover:shadow-lg hover:scale-105"
              >
                Demo anfragen
              </a>
            </div>
          </div>
          
          {/* Plus Plan */}
          <div className="scroll-animate group relative opacity-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            {/* Glow effect */}
            <div className="absolute -inset-6 bg-gradient-to-br from-electric-blue/40 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            <div className="bg-white rounded-2xl p-8 border-2 border-electric-blue relative card-lift hover:border-electric-blue/80 transition-all duration-500 scale-105 md:scale-100">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-electric-blue to-electric-blue/80 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg shadow-electric-blue/30">
                EMPFOHLEN
              </div>
              <h3 className="font-serif text-xl font-bold text-navy mb-2">
                ONE PAGER + WARTUNG
              </h3>
              <div className="mb-6">
                <span className="font-serif text-4xl md:text-5xl font-bold text-navy">599€</span>
                <span className="text-muted-foreground ml-1">+ 59€/Monat</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plusFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 opacity-0 animate-fade-in" style={{ animationDelay: `${600 + index * 50}ms` }}>
                    <Check className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                    <span className="text-navy">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="block w-full text-center bg-gradient-to-r from-electric-blue to-electric-blue/90 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-electric-blue/40 hover:scale-105 transform"
              >
                Demo anfragen
              </a>
            </div>
          </div>
        </div>
        
        <p className="scroll-animate text-center text-muted-foreground opacity-0 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          Mehr Seiten, Shop oder Buchungssystem? 
          <br className="md:hidden" />
          {" "}Preis nach kurzem Gespräch.
        </p>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      `}</style>
    </section>
  )
}
