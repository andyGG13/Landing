"use client"

import { useEffect, useRef } from "react"
import { Search, Clock, Euro } from "lucide-react"

export function ProblemSection() {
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

  const problems = [
    {
      icon: Search,
      title: "Nicht gefunden",
      description: "93% der Kunden suchen Businesses zuerst bei Google. Ohne Website existieren Sie für sie schlicht nicht."
    },
    {
      icon: Clock,
      title: "Ewig gewartet",
      description: "Agenturen haben Wartelisten von 6 bis 8 Wochen. Bis Ihre Website live ist, haben Kunden längst woanders angerufen."
    },
    {
      icon: Euro,
      title: "Zu teuer gedacht",
      description: "Viele glauben eine professionelle Website kostet Tausende Euro. Das stimmt nicht — wenn man weiß wie."
    }
  ]

  return (
    <section 
      id="problem"
      ref={sectionRef}
      className="bg-gray-light py-24 md:py-40 relative overflow-hidden -mt-px"
    >
      {/* Animated background glow effects */}
      <div className="absolute top-1/3 -right-32 w-full h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in"></div>
      <div className="absolute -bottom-32 -left-32 w-full h-96 bg-electric-blue/8 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            KOMMT IHNEN DAS BEKANNT VOR?
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-6 text-balance opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Jeden Tag rufen Kunden bei Ihrer 
            Konkurrenz an — nicht bei Ihnen.
          </h2>
          
          <p className="scroll-animate text-muted-foreground text-lg leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Nicht weil Ihr Angebot schlechter ist. Sondern weil 
            sie Sie online nicht finden. Oder weil Ihre Website 
            keinen professionellen Eindruck macht. Oder weil Ihre 
            Telefonnummer nicht auf Anhieb sichtbar ist. 
            Das Ergebnis ist immer dasselbe: der Kunde ruft 
            woanders an.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="scroll-animate group relative opacity-0 animate-fade-in"
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-6 bg-gradient-to-br from-electric-blue/30 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              
              {/* Card */}
              <div className="bg-white rounded-xl p-6 md:p-8 border border-border hover:border-electric-blue/30 transition-all duration-500 transform group-hover:scale-105 group-hover:shadow-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-blue/20 to-electric-blue/5 rounded-lg flex items-center justify-center mb-5 group-hover:from-electric-blue/40 transition-all duration-300">
                  <problem.icon className="w-6 h-6 text-electric-blue" />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy mb-3">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Diagonal divider */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)' }} />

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
