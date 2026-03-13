"use client"

import { useEffect, useRef } from "react"

export function SolutionSection() {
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
      id="solution"
      ref={sectionRef}
      className="bg-gradient-to-b from-white to-white py-24 md:py-40 relative overflow-hidden -mt-px"
    >
      {/* Animated background glow effects */}
      <div className="absolute top-0 -left-32 w-full h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in"></div>
      <div className="absolute bottom-20 -right-32 w-full h-96 bg-electric-blue/8 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            MEIN ANSATZ
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-6 text-balance opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Eine Website die Kunden bringt —
            nicht nur gut aussieht.
          </h2>
          
          <div className="scroll-animate opacity-0 animate-fade-in relative" style={{ animationDelay: "0.2s" }}>
            {/* Glow effect behind text */}
            <div className="absolute -inset-8 bg-gradient-to-r from-electric-blue/20 via-transparent to-electric-blue/10 blur-2xl -z-10"></div>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Die meisten Websites sind digitale Broschüren. 
              Schön anzusehen, aber niemand ruft an. Meine Websites 
              haben ein einziges Ziel: dass der Besucher innerhalb 
              von 30 Sekunden zum Telefon greift. Große Telefonnummer. 
              Klarer Anruf-Button. Vertrauensaufbau in Sekunden. 
              Kein Schnickschnack der ablenkt.
            </p>
          </div>
        </div>
      </div>
      
      {/* Diagonal divider */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-navy" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)' }} />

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
