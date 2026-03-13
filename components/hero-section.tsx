"use client"

import { useEffect, useRef, useState } from "react"
import { CheckIcon } from "lucide-react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animateWords, setAnimateWords] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateWords(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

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

  const headlineWords = ["Mehr", "Anrufe.", "Mehr", "Kunden.", "Neue", "Website."]

  return (
    <section 
      ref={sectionRef}
      className="bg-navy min-h-[100vh_-_80px] md:min-h-screen flex items-center pt-20 md:pt-24 pb-16 md:pb-24 relative overflow-hidden"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern grid-animate opacity-60" />
      
      {/* Enhanced Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-full h-full bg-electric-blue/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-full h-full bg-electric-blue/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Extra glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/3 right-1/4 w-full h-full bg-electric-blue/10 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: '1s' }}></div>
      
      {/* Animated floating shapes */}
      <div className="absolute top-20 right-20 w-24 h-24 border-3 border-electric-blue/20 rounded-lg opacity-0 animate-fade-in" style={{ animationDelay: '0.8s', animation: 'float 6s ease-in-out infinite 0.8s both' }}></div>
      <div className="absolute bottom-32 left-20 w-20 h-20 border-2 border-electric-blue/15 rounded-full opacity-0 animate-fade-in" style={{ animationDelay: '1.2s', animation: 'float 8s ease-in-out infinite 1.2s both' }}></div>
      
      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <div className="max-w-3xl">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            WEBDESIGN · REGENSBURG
          </span>
          
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6" style={{ perspective: '1000px' }}>
            {headlineWords.map((word, index) => (
              <span
                key={index}
                className={`word-animate inline-block mr-3 ${index === 2 || index === 4 ? 'block' : ''}`}
                style={{ 
                  animationDelay: animateWords ? `${index * 120}ms` : '0ms',
                  animationPlayState: animateWords ? 'running' : 'paused'
                }}
              >
                {word}
              </span>
            ))}
          </h1>
          
          <p className="scroll-animate text-gray-text text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            Websites für lokale Businesses in Regensburg, die mehr Termin-Anfragen bringen. Fertig in 7 Tagen.
          </p>
          
          <a
            href="#contact"
            className="scroll-animate inline-flex items-center bg-electric-blue text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-lg transition-all duration-300 text-base md:text-lg mb-8 btn-fill-hover hover:shadow-lg hover:shadow-electric-blue/30"
          >
            Kostenlose Demo anfragen
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          
          <div className="scroll-animate flex flex-col md:flex-row md:items-center gap-3 md:gap-6 text-white text-sm">
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-electric-blue" />
              Mehr Anrufe ab Woche 1
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-electric-blue" />
              Lokal optimiert für Regensburg
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-electric-blue" />
              Website fertig in 7 Tagen
            </span>
          </div>
        </div>
      </div>
      
    </section>
  )
}
