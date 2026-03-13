"use client"

import { useEffect, useRef, useState } from "react"


function useCountUp(end: number, duration: number = 2000, startCounting: boolean) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    if (!startCounting) return
    
    let startTime: number | null = null
    let animationFrame: number
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }
    
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, startCounting])
  
  return count
}

export function ResultSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  
  const count = useCountUp(30, 1500, isVisible)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            entry.target.querySelectorAll(".scroll-animate").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("visible")
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])



  return (
    <section 
      id="result"
      ref={sectionRef}
      className="bg-gradient-to-b from-white via-white to-gray-light py-24 md:py-40 relative overflow-hidden -mt-px"
    >
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-full h-96 bg-electric-blue/12 rounded-full blur-[120px] opacity-0 animate-fade-in" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-gradient-to-t from-electric-blue/8 to-transparent -z-10"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header Stats - Minimal */}
        <div className="text-center mb-20 md:mb-24">
          <span className="inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-4 opacity-0 animate-fade-in">
            ECHTES ERGEBNIS
          </span>
          
          <div className="relative inline-block opacity-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="absolute -inset-8 md:-inset-16 bg-gradient-to-r from-electric-blue/40 via-electric-blue/20 to-transparent blur-3xl -z-10 animate-pulse"></div>
            <h2 className="font-serif text-7xl md:text-8xl lg:text-9xl font-bold text-navy leading-none animate-pop-in">
              {count}
            </h2>
          </div>
          
          <p className="text-navy text-lg md:text-2xl font-semibold mt-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            neue Termin-Anfragen im <span className="text-electric-blue">ersten Monat</span>
          </p>
        </div>
        
        {/* Main overlapping content section */}
        <div className="relative min-h-[600px] md:h-[700px] flex flex-col md:flex-row md:items-center md:justify-center gap-8 md:gap-0">
          {/* Left quote - floating card with 3D effect */}
          <div className="w-full md:absolute md:left-0 md:top-1/4 md:w-80 md:top-1/3 opacity-0 animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <div className="relative group">
              {/* Gradient background for card */}
              <div className="absolute -inset-6 bg-gradient-to-br from-electric-blue/30 via-electric-blue/10 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Quote card */}
              <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-electric-blue/20 hover:border-electric-blue/40 transition-all duration-500 transform group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-electric-blue/20">
                {/* Quotation mark */}
                <div className="text-6xl md:text-8xl text-electric-blue/20 leading-none font-serif mb-2">✦</div>
                
                <blockquote className="text-navy text-base md:text-lg leading-relaxed mb-6 font-medium">
                  &ldquo;Deutlich mehr Anrufe von der neuen Website. Innerhalb von Tagen waren die ersten Neukunden da.&rdquo;
                </blockquote>
                
                <div className="pt-4 border-t border-electric-blue/20">
                  <p className="text-electric-blue font-bold text-sm">Friseursalon Margross</p>
                  <p className="text-muted-foreground text-xs mt-1">Regensburg · Echte Anrufe · Echte Ergebnisse</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Center iPhone - large and prominent */}
          <div className="relative md:absolute md:inset-0 flex items-center justify-center opacity-0 animate-pop-in w-full md:w-auto" style={{ animationDelay: '0.4s' }}>
            {/* Multiple glow layers */}
            <div className="absolute w-[350px] md:w-[550px] h-[350px] md:h-[550px] bg-gradient-to-br from-electric-blue/50 to-transparent rounded-full blur-[140px] opacity-70 animate-pulse" style={{ animationDelay: '0s' }}></div>
            <div className="absolute w-[280px] md:w-[450px] h-[280px] md:h-[450px] bg-gradient-to-tl from-electric-blue/40 to-transparent rounded-full blur-[120px] opacity-60 animate-pulse" style={{ animationDuration: '3s', animationDelay: '0.5s' }}></div>
            
            {/* Rotating ring */}
            <div className="absolute w-[330px] md:w-[480px] h-[330px] md:h-[480px] border-3 border-transparent bg-gradient-to-r from-electric-blue/80 to-transparent rounded-full animate-spin-slow opacity-70" style={{
              backgroundClip: 'padding-box',
              borderImage: 'linear-gradient(135deg, #2563EB, transparent) 1'
            }}></div>
            
            {/* Phone image */}
            <div className="phone-float relative z-10">
              <img 
                src="/phone.png" 
                alt="iPhone mockup" 
                className="w-[240px] md:w-[380px] drop-shadow-[0_20px_60px_rgba(0,100,255,0.4)] hover:drop-shadow-[0_30px_80px_rgba(0,100,255,0.6)] transition-all duration-500 transform hover:scale-105"
              />
            </div>
          </div>
          
          {/* Right stat card - complementary info */}
          <div className="w-full md:absolute md:right-0 md:bottom-1/4 md:w-72 md:bottom-1/3 opacity-0 animate-slide-in-right" style={{ animationDelay: '0.5s' }}>
            <div className="group">
              <div className="absolute -inset-6 bg-gradient-to-tl from-electric-blue/30 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-electric-blue/20 hover:border-electric-blue/40 transition-all duration-500 transform group-hover:scale-105">
                <div className="space-y-4">
                  <div>
                    <p className="text-electric-blue font-bold text-sm">DAS ERGEBNIS</p>
                    <p className="text-navy text-2xl md:text-2xl font-bold mt-2">30+</p>
                    <p className="text-muted-foreground text-sm">Terminanfragen pro Monat</p>
                  </div>
                  <div className="pt-4 border-t border-electric-blue/10">
                    <p className="text-navy font-semibold text-sm">✓ 2× mehr Anrufe</p>
                    <p className="text-navy font-semibold text-sm mt-2">✓ 2× mehr Kunden</p>
                    <p className="text-navy font-semibold text-sm mt-2">✓ +1000€ pro Monat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom CTA - after overflow container */}
        <div className="mt-20 md:mt-12 text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <button className="bg-electric-blue text-white font-semibold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-electric-blue/40 transition-all duration-300 inline-flex items-center gap-2 text-lg">
            Erreiche dein nächstes Ergebnis
            <span>→</span>
          </button>
          <p className="text-muted-foreground text-sm mt-6">Jede Website kriegt eine kostenlose Live-Demo vorab</p>
        </div>
      </div>
      
      {/* Enhanced animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(60px) rotateY(-10deg); }
          to { opacity: 1; transform: translateX(0) rotateY(0deg); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-60px) rotateY(10deg); }
          to { opacity: 1; transform: translateX(0) rotateY(0deg); }
        }
        @keyframes pop-in {
          0% { opacity: 0; transform: scale(0.7); }
          60% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in { animation: fade-in 0.9s ease-out forwards; }
        .animate-slide-in-right { animation: slide-in-right 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-slide-in-left { animation: slide-in-left 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-pop-in { animation: pop-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-spin-slow { animation: spin-slow 10s linear infinite; }
        .phone-float { animation: float 3s ease-in-out infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
      `}</style>
      
    </section>
  )
}
