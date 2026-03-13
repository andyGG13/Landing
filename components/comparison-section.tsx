"use client"

import { useEffect, useRef, useState } from "react"
import { X, Check } from "lucide-react"

export function ComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animateRows, setAnimateRows] = useState(false)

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
            // Start row animations after header animates
            setTimeout(() => {
              setAnimateRows(true)
            }, 400)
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

  const comparisons = [
    { label: "Preis", agency: "2.000–5.000€", daniel: "Ab 599€" },
    { label: "Wartezeit", agency: "6–8 Wochen", daniel: "7 Tage" },
    { label: "Demo vorab", agency: false, daniel: "Kostenlos" },
    { label: "Fokus", agency: "Schöne Website", daniel: "Mehr Kunden" },
    { label: "Kontakt", agency: "Projektmanager", daniel: "Direkt mit mir" },
  ]

  return (
    <section 
      ref={sectionRef}
      className="bg-navy py-20 md:py-28 relative"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6">
            WARUM DANIEL KOCH
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
            Kein langer Prozess. Kein Agentur-Aufwand.
            <br className="hidden md:block" />
            Einfach mehr Kunden.
          </h2>
        </div>
        
        <div className="max-w-3xl mx-auto overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-4 px-3 text-white/60 font-medium text-sm"></th>
                <th className="text-center py-4 px-3 text-white/60 font-medium text-sm">Agentur</th>
                <th className="text-center py-4 px-3 text-electric-blue font-semibold text-sm">Daniel Koch</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, index) => (
                <tr 
                  key={index} 
                  className={`border-b border-white/10 row-animate ${animateRows ? '' : 'opacity-0'}`}
                  style={{ 
                    animationDelay: animateRows ? `${index * 100}ms` : '0ms',
                    animationPlayState: animateRows ? 'running' : 'paused'
                  }}
                >
                  <td className="py-4 px-3 text-white font-medium">{row.label}</td>
                  <td className="py-4 px-3 text-center text-white/60">
                    {row.agency === false ? (
                      <X className="w-5 h-5 mx-auto text-white/40" />
                    ) : (
                      row.agency
                    )}
                  </td>
                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center gap-1.5 text-white font-medium">
                      {row.daniel === "Kostenlos" && (
                        <Check className="w-5 h-5 text-electric-blue" />
                      )}
                      <span className="text-electric-blue">{row.daniel}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="scroll-animate text-center text-white/80 mt-10 md:mt-12 text-lg max-w-2xl mx-auto">
          Sie reden direkt mit der Person die Ihre Website 
          baut — kein Projektmanager, keine Warteschlange.
        </p>
      </div>
      
    </section>
  )
}
