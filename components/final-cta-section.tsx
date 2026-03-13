"use client"

import { useEffect, useRef } from "react"

export function FinalCTASection() {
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

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="bg-electric-blue py-24 md:py-36 relative overflow-hidden -mt-px"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/3 rounded-full blur-2xl" />
      </div>
      
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 text-balance">
          Wie viele Kunden verlieren Sie
          gerade jeden Monat?
        </h2>
        
        <p className="scroll-animate text-white/90 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          Finden Sie es heraus — kostenlos. Ich erstelle Ihnen 
          eine Demo Ihrer neuen Website in 24 Stunden. 
          Kein Risiko, keine Verpflichtung.
        </p>
        
        <a
          href="#contact"
          className="scroll-animate inline-flex items-center bg-white text-navy font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-lg mb-6 hover:shadow-lg hover:shadow-white/30 hover:scale-105 transform"
        >
          Kostenlose Demo anfragen
          <span className="ml-2">→</span>
        </a>
        
        <p className="scroll-animate text-white/70 text-sm">
          Per WhatsApp, Telefon oder E-Mail
        </p>
      </div>
      
    </section>
  )
}
