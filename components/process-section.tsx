"use client"

import { useEffect, useRef, useState } from "react"

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animateLine, setAnimateLine] = useState(false)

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
            // Start line animation after cards appear
            setTimeout(() => {
              setAnimateLine(true)
            }, 600)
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

  const steps = [
    {
      number: "1",
      title: "Kostenlose Demo",
      description: "Ich erstelle Ihnen vorab eine fertige Demo Ihrer neuen Website. Sie sehen genau was Sie bekommen — bevor Sie einen Cent zahlen."
    },
    {
      number: "2",
      title: "Feedback & Anpassung",
      description: "Sie sagen was geändert werden soll. Ich setze es um. Schnell, direkt, ohne Diskussion."
    },
    {
      number: "3",
      title: "Live in 7 Tagen",
      description: "Ihre Website geht online. Ab diesem Moment kann jeder Neukunde Sie finden — und anrufen."
    }
  ]

  return (
    <section 
      id="process"
      ref={sectionRef}
      className="bg-white py-24 md:py-40 relative overflow-hidden -mt-px"
    >
      {/* Animated background glow effects */}
      <div className="absolute top-1/3 -right-32 w-full h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in"></div>
      <div className="absolute -bottom-32 -left-32 w-full h-96 bg-electric-blue/8 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            SO LÄUFT ES AB
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Von 0 auf online in 3 Schritten
          </h2>
        </div>
        
        <div className="relative">
          {/* Connecting line - visible on md+ screens */}
          <div className="hidden md:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-0.5 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 100 2" preserveAspectRatio="none">
              <line 
                x1="0" 
                y1="1" 
                x2="100" 
                y2="1" 
                stroke="#2563EB" 
                strokeWidth="2"
                strokeDasharray="100"
                strokeDashoffset={animateLine ? "0" : "100"}
                className="transition-all duration-1500 ease-out"
                style={{ transitionDuration: '1.5s' }}
              />
            </svg>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="scroll-animate text-center relative group opacity-0 animate-fade-in"
                style={{ animationDelay: `${300 + index * 100}ms` }}
              >
                {/* Glow effect */}
                <div className="absolute -inset-8 bg-gradient-to-b from-electric-blue/30 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

                <div className="relative inline-block mb-4 group/circle">
                  {/* Circle background with glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/40 to-transparent rounded-full blur-xl opacity-0 group-hover/circle:opacity-100 transition-opacity duration-500 scale-150"></div>
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-electric-blue/10 to-electric-blue/5 flex items-center justify-center mx-auto relative border-2 border-electric-blue/20 group-hover/circle:border-electric-blue/60 transition-all duration-300">
                    <span className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-electric-blue">
                      {step.number}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-navy mb-3 group-hover:text-electric-blue transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto group-hover:text-muted-foreground/80 transition-colors duration-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="scroll-animate text-center opacity-0 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <a
            href="#contact"
            className="inline-flex items-center bg-electric-blue text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-lg hover:shadow-lg hover:shadow-electric-blue/40 transform hover:scale-105"
          >
            Jetzt kostenlose Demo anfragen
          </a>
        </div>
      </div>
      
      {/* Diagonal divider */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gray-light" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)' }} />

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
