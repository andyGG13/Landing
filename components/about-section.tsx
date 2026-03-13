"use client"

import { useEffect, useRef } from "react"

export function AboutSection() {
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
      className="bg-navy py-24 md:py-36 relative overflow-hidden -mt-px"
    >
      {/* Decorative geometric shapes */}
      <div className="absolute top-1/4 -right-20 w-64 h-64 border border-electric-blue/10 rounded-full" />
      <div className="absolute top-1/3 -right-10 w-40 h-40 border border-electric-blue/5 rounded-full" />
      <div className="absolute bottom-1/4 -left-16 w-48 h-48 bg-electric-blue/5 rounded-full blur-2xl" />
      
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8">
          Wer steckt dahinter?
        </h2>
        
        <p className="scroll-animate text-gray-text text-lg md:text-xl leading-relaxed">
          Ich bin Daniel — 18 Jahre alt, aus Regensburg.
          <br className="hidden md:block" />
          Ich baue keine Websites um Websites zu bauen. 
          <br className="hidden md:block" />
          Ich baue sie damit Ihr Telefon öfter klingelt.
          <br className="hidden md:block" />
          <br className="hidden md:block" />
          Kein Agentur-Aufwand. Kein Fachjargon. 
          <br className="hidden md:block" />
          Kein wochenlanger Prozess. Sie reden direkt 
          <br className="hidden md:block" />
          mit mir — der Person die Ihre Website baut.
        </p>
      </div>
      
    </section>
  )
}
